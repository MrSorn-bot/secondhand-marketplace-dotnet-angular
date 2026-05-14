using API.DTOs;
using API.DTOs.CreateDtos;
using API.Extensions;
using Core.Entities;
using Core.Interfaces;
using Core.Specifications;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity; // ⭐️ 1. เพิ่ม using สำหรับ Identity
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers;

[Authorize]
// ⭐️ 2. เพิ่ม UserManager และ SignInManager เข้ามาใน Constructor
public class ShopsController(
    IUnitOfWork unit,
    UserManager<AppUser> userManager,
    SignInManager<AppUser> signInManager) : BaseApiController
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

    [HttpPost]
    public async Task<ActionResult<ShopDto>> CreateShop(ShopCreateDto shopDto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId == null) return Unauthorized();

        // 1. เช็คว่ามีร้านค้าอยู่แล้วหรือไม่
        var spec = new ShopByUserIdSpecification(userId);
        var existingShop = await unit.Repository<Shop>().GetEntityWithSpec(spec);

        if (existingShop != null) return BadRequest("คุณมีร้านค้าอยู่แล้วในระบบ");

        // 2. สร้างออบเจ็กต์ร้านค้า
        var shop = new Shop
        {
            UserId = userId,
            ShopName = shopDto.ShopName,
            Description = shopDto.Description,
            ShopPhoneNumber = shopDto.ShopPhoneNumber,
            Status = "Active",
            CreatedAt = DateTime.Now
        };

        // 3. ถ้าผู้ใช้ส่งที่อยู่มาด้วย ให้สร้างที่อยู่ผูกกับร้านค้า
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

        // 4. บันทึกลงฐานข้อมูล
        if (await unit.Complete())
        {
            // ⭐️ 5. เพิ่ม Logic การเลื่อนขั้นเป็น Seller ตรงนี้
            var user = await userManager.FindByIdAsync(userId);
            if (user != null && !await userManager.IsInRoleAsync(user, "Seller"))
            {
                var roleResult = await userManager.AddToRoleAsync(user, "Seller");
                if (roleResult.Succeeded)
                {
                    // รีเฟรช Cookie ให้จำสิทธิ์ Seller ใหม่ทันที
                    await signInManager.RefreshSignInAsync(user);
                }
            }

            return Ok(shop.ToDto());
        }

        return BadRequest("เกิดข้อผิดพลาดในการสร้างร้านค้า");
    }

    [HttpPut]
    public async Task<ActionResult<ShopDto>> UpdateShop(ShopCreateDto shopDto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId == null) return Unauthorized();

        var spec = new ShopByUserIdSpecification(userId);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(spec);

        if (shop == null) return NotFound("ไม่พบร้านค้าของคุณ");

        // อัปเดตข้อมูลร้านค้า
        shop.ShopName = shopDto.ShopName;
        shop.Description = shopDto.Description;
        shop.ShopPhoneNumber = shopDto.ShopPhoneNumber;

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
}