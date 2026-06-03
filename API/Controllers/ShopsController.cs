using API.DTOs;
using API.DTOs.CreateDtos;
using API.Extensions;
using Core.Entities;
using Core.Entities.Enum;
using Core.Interface;
using Core.Interface.Specifications;
using Core.Interfaces;
using Core.Specifications;
using Infrastructure.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity; // ⭐️ 1. เพิ่ม using สำหรับ Identity
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers;

[Authorize]
public class ShopsController(
    IUnitOfWork unit,
    UserManager<AppUser> userManager,
    SignInManager<AppUser> signInManager, IFileUpload fileUpload) : BaseApiController
{
    [HttpGet("my-shop")]
    public async Task<ActionResult<ShopDto>> GetMyShop()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId == null) return Unauthorized();

        var spec = new ShopByUserIdSpecification(userId);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(spec);

        if (shop == null) return NotFound("คุณยังไม่ได้เปิดร้านค้า");

        return Ok(shop.ToDto());
    }
    [HttpPost("auto-create")]
    public async Task<ActionResult> AutoCreateShop()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var userName = User.FindFirstValue(ClaimTypes.Name) ?? "ผู้ใช้งาน";

        // ⭐️ 1. เปลี่ยนวิธีค้นหามาใช้ Specification แทน FirstOrDefaultAsync
        var spec = new ShopByUserIdSpecification(userId!);
        var existingShop = await unit.Repository<Shop>().GetEntityWithSpec(spec);

        if (existingShop != null)
        {
            return Ok(new { message = "คุณมีคลังสินค้าอยู่แล้ว", shopId = existingShop.Id });
        }

        // 2. สร้างร้านค้า (คลังสินค้า) อัตโนมัติ
        var shop = new Shop
        {
            UserId = userId!,
            ShopName = $"คลังสินค้าของ {userName}",
            Status = ShopStatus.Active

        };

        unit.Repository<Shop>().Add(shop);

        if (await unit.Complete())
        {
            // 💡 [Optional] เพิ่ม Role "Seller" ให้อัตโนมัติด้วยเลยก็ได้ครับ
            var user = await userManager.FindByIdAsync(userId!);
            if (user != null && !await userManager.IsInRoleAsync(user, "Seller"))
            {
                await userManager.AddToRoleAsync(user, "Seller");
                await signInManager.RefreshSignInAsync(user);
            }

            return Ok(new { message = "สร้างคลังสินค้าสำเร็จ", shopId = shop.Id });
        }

        return BadRequest("เกิดข้อผิดพลาดในการสร้างคลังสินค้า");
    }
    // ⭐️ อย่าลืม Inject IFileUpload บน Constructor ของ Controller ด้วยนะครับ
    // public class ShopsController(IUnitOfWork unit, UserManager<AppUser> userManager, SignInManager<AppUser> signInManager, IFileUpload fileUpload) : BaseApiController

    [HttpPost]
    public async Task<ActionResult<ShopDto>> CreateShop([FromForm] ShopCreateDto shopDto) // ⭐️ เปลี่ยนเป็น [FromForm]
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId == null) return Unauthorized();

        var spec = new ShopByUserIdSpecification(userId);
        var existingShop = await unit.Repository<Shop>().GetEntityWithSpec(spec);

        if (existingShop != null) return BadRequest("คุณมีร้านค้าอยู่แล้วในระบบ");

        var shop = new Shop
        {
            UserId = userId,
            ShopName = shopDto.ShopName,
            Description = shopDto.Description,
            ShopPhoneNumber = shopDto.ShopPhoneNumber,
            Status = ShopStatus.Active,
            CreatedAt = DateTime.Now
        };

        // ⭐️ เพิ่มการอัปโหลดรูปลงโฟลเดอร์ images/shops
        if (shopDto.LogoFile != null && shopDto.LogoFile.Length > 0)
        {
            shop.Logo = await fileUpload.UploadFile(shopDto.LogoFile, @"images\shops");
        }

        if (shopDto.ShopAddress != null)
        {
            shop.ShopAddress = new Address
            {
                UserId = userId,
                ReceiverName = shopDto.ShopAddress.ReceiverName,
                PhoneNumber = shopDto.ShopAddress.PhoneNumber,
                AddressLine = shopDto.ShopAddress.AddressLine,
                SubDistrict = shopDto.ShopAddress.SubDistrict,
                District = shopDto.ShopAddress.District,
                Province = shopDto.ShopAddress.Province,
                PostalCode = shopDto.ShopAddress.PostalCode,
                IsDefault = shopDto.ShopAddress.IsDefault
            };
        }

        unit.Repository<Shop>().Add(shop);

        if (await unit.Complete())
        {
            var user = await userManager.FindByIdAsync(userId);
            if (user != null && !await userManager.IsInRoleAsync(user, "Seller"))
            {
                var roleResult = await userManager.AddToRoleAsync(user, "Seller");
                if (roleResult.Succeeded) await signInManager.RefreshSignInAsync(user);
            }
            return Ok(shop.ToDto());
        }

        return BadRequest("เกิดข้อผิดพลาดในการสร้างร้านค้า");
    }
    // ==========================================
    // ⭐️ ฟังก์ชันที่เพิ่มใหม่: ดึงข้อมูลร้านค้าด้วย ID
    // ==========================================
    [AllowAnonymous] // อนุญาตให้คนที่ยังไม่ล็อกอิน สามารถเข้ามาส่องดูหน้าร้านค้าได้
    [HttpGet("{id}")]
    public async Task<ActionResult<ShopDto>> GetShopById(int id)
    {

        var spec = new ShopByIdSpecification(id);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(spec);

        if (shop == null) return NotFound("ไม่พบร้านค้านี้ในระบบ");

        return Ok(shop.ToDto());
    }
    [HttpPut]
    // ⭐️ 1. เพิ่ม [FromForm] ตรงนี้เพื่อให้ API รับไฟล์รูปคู่กับข้อมูลตัวอักษรได้
    public async Task<ActionResult<ShopDto>> UpdateShop([FromForm] ShopCreateDto shopDto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId == null) return Unauthorized();

        var spec = new ShopByUserIdSpecification(userId);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(spec);

        if (shop == null) return NotFound("ไม่พบร้านค้าของคุณ");

        // อัปเดตข้อมูลร้านค้าทั่วไป
        shop.ShopName = shopDto.ShopName;
        shop.Description = shopDto.Description;
        shop.ShopPhoneNumber = shopDto.ShopPhoneNumber;

        // ⭐️ 2. เช็คว่ามีการส่งไฟล์รูปภาพใหม่มาด้วยไหม ถ้ามีให้อัปโหลดทับ
        if (shopDto.LogoFile != null && shopDto.LogoFile.Length > 0)
        {
            shop.Logo = await fileUpload.UploadFile(shopDto.LogoFile, @"images\shops");
        }

        // อัปเดตข้อมูลที่อยู่
        if (shopDto.ShopAddress != null)
        {
            if (shop.ShopAddress == null)
            {
                // ถ้าไม่เคยมีที่อยู่เลย ให้สร้างใหม่
                shop.ShopAddress = new Address { UserId = userId };
            }

            shop.ShopAddress.ReceiverName = shopDto.ShopAddress.ReceiverName;
            shop.ShopAddress.PhoneNumber = shopDto.ShopAddress.PhoneNumber;
            shop.ShopAddress.AddressLine = shopDto.ShopAddress.AddressLine;
            shop.ShopAddress.SubDistrict = shopDto.ShopAddress.SubDistrict;
            shop.ShopAddress.District = shopDto.ShopAddress.District;
            shop.ShopAddress.Province = shopDto.ShopAddress.Province;
            shop.ShopAddress.PostalCode = shopDto.ShopAddress.PostalCode;
            shop.ShopAddress.IsDefault = shopDto.ShopAddress.IsDefault;
        }

        unit.Repository<Shop>().Update(shop);

        if (await unit.Complete())
        {
            return Ok(shop.ToDto());
        }

        return BadRequest("เกิดข้อผิดพลาดในการอัปเดตข้อมูลร้านค้า");
    }
    // ==========================================
    // ⭐️ ดึงรายการร้านค้าทั้งหมด (ใครก็ดูได้)
    // ==========================================
    [AllowAnonymous]
    [HttpGet] // GET api/shops
    public async Task<ActionResult<IReadOnlyList<ShopDto>>> GetShops()
    {
        var spec = new AllShopsSpecification();
        var shops = await unit.Repository<Shop>().ListAsync(spec);

        // แปลง Entity เป็น Dto ก่อนส่งให้ Angular
        return Ok(shops.Select(s => s.ToDto()));
    }
}