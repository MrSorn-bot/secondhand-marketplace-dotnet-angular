using API.DTOs;
using API.DTOs.CreateDtos;
using API.Errors;
using API.Helpers;
using API.RequestHelpers;
using AutoMapper;
using Core.Entities;
using Core.Entities.Communication;
using Core.Entities.Enum;
using Core.Interface;
using Core.Interface.Specifications.ProductSpec;
using Core.Interfaces;
using Core.Specifications;
using Core.Utility;
using Infrastructure.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers;

public class ProductsController(IUnitOfWork unit, IMapper mapper, IFileUpload fileUpload) : BaseApiController
{
    // ==========================================
    // ส่วนของผู้ใช้บริการ (ค้นหา/ดูสินค้า) - เข้าถึงได้ทุกคน
    // ==========================================

    [HttpGet]
    public async Task<ActionResult<Pagination<ProductToReturnDto>>> GetProducts([FromQuery] ProductSpecParams productParams)
    {
        var spec = new ProductWithCategoryAndShopSpecification(productParams);
        var countSpec = new ProductWithFiltersForCountSpecification(productParams);

        var totalItems = await unit.Repository<Product>().CountAsync(countSpec);
        var products = await unit.Repository<Product>().ListAsync(spec);

        var data = mapper.Map<IReadOnlyList<Product>, IReadOnlyList<ProductToReturnDto>>(products);

        return Ok(new Pagination<ProductToReturnDto>(productParams.PageIndex, productParams.PageSize, totalItems, data));
    }

    [HttpGet("my-products")]
    [Authorize]
    public async Task<ActionResult<Pagination<ProductToReturnDto>>> GetSellerProducts([FromQuery] ProductSpecParams productParams)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId == null) return Unauthorized();

        // 1. ค้นหาร้านค้าของ Seller คนนี้ก่อน
        var shopSpec = new ShopByUserIdSpecification(userId);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(shopSpec);
        if (shop == null) return BadRequest(new ApiErrorResponse(400, "ไม่พบข้อมูลร้านค้าของคุณ", null));

        // 2. ส่ง ShopId เข้าไปกรองใน Params 
        productParams.ShopId = shop.Id;

        var spec = new ProductWithCategoryAndShopSpecification(productParams);
        var countSpec = new ProductWithFiltersForCountSpecification(productParams);

        var totalItems = await unit.Repository<Product>().CountAsync(countSpec);
        var products = await unit.Repository<Product>().ListAsync(spec);

        var data = mapper.Map<IReadOnlyList<Product>, IReadOnlyList<ProductToReturnDto>>(products);

        return Ok(new Pagination<ProductToReturnDto>(productParams.PageIndex, productParams.PageSize, totalItems, data));
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ProductToReturnDto>> GetProduct(int id)
    {
        var spec = new ProductWithCategoryAndShopSpecification(id);
        var product = await unit.Repository<Product>().GetEntityWithSpec(spec);

        if (product == null) return NotFound(new ApiErrorResponse(404, "ไม่พบสินค้านี้ในระบบ", null));

        return Ok(mapper.Map<Product, ProductToReturnDto>(product));
    }

    // ==========================================
    // ส่วนของผู้ขาย (จัดการสินค้า)
    // ==========================================

    [HttpPost]
    [Authorize]
    public async Task<ActionResult<ProductToReturnDto>> CreateProduct([FromForm] ProductCreateDto productDto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId == null) return Unauthorized();

        var shopSpec = new ShopByUserIdSpecification(userId);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(shopSpec);

        if (shop == null) return BadRequest(new ApiErrorResponse(400, "คุณต้องเปิดร้านค้าก่อนจึงจะเพิ่มสินค้าได้", null));

        // ⭐️ จุดที่ 1: วนลูปอัปโหลดหลายไฟล์
        var uploadedImageUrls = new List<string>();

        if (productDto.Files != null && productDto.Files.Count > 0)
        {
            foreach (var file in productDto.Files)
            {
                if (file.Length > 0)
                {
                    var url = await fileUpload.UploadFile(file, SD.ProductImgPath);
                    uploadedImageUrls.Add(url);
                }
            }
        }
        else
        {
            return BadRequest(new ApiErrorResponse(400, "กรุณาแนบรูปภาพสินค้าอย่างน้อย 1 รูป", null));
        }

        var product = mapper.Map<ProductCreateDto, Product>(productDto);

        product.ShopId = shop.Id;
        // ⭐️ จุดที่ 2: เอา URL ทั้งหมดมาต่อกันด้วยคอมม่า
        product.ImageUrl = string.Join(",", uploadedImageUrls);

        unit.Repository<Product>().Add(product);

        if (await unit.Complete())
        {
            return Ok(mapper.Map<Product, ProductToReturnDto>(product));
        }

        // กรณีบันทึก DB ไม่ผ่าน ให้ลบไฟล์รูปทั้งหมดทิ้ง
        foreach (var url in uploadedImageUrls)
        {
            fileUpload.DeleteFile(url);
        }

        return BadRequest(new ApiErrorResponse(400, "เกิดข้อผิดพลาดในการเพิ่มสินค้า", null));
    }

    [HttpPut("{id}")]
    [Authorize]
    public async Task<ActionResult<ProductToReturnDto>> UpdateProduct(int id, [FromForm] ProductCreateDto productDto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var product = await unit.Repository<Product>().GetByIdAsync(id);

        if (product == null) return NotFound(new ApiErrorResponse(404, "ไม่พบข้อมูลสินค้า", null));

        var shopSpec = new ShopByUserIdSpecification(userId);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(shopSpec);

        if (shop == null || product.ShopId != shop.Id)
            return Unauthorized(new ApiErrorResponse(401, "คุณไม่มีสิทธิ์แก้ไขสินค้านี้", null));

        string oldPictureUrl = product.ImageUrl ?? ""; // เก็บ URL รูปเก่า (คอมม่าคั่น)
        var uploadedImageUrls = new List<string>();
        bool hasNewFiles = productDto.Files != null && productDto.Files.Count > 0;

        // ⭐️ จุดที่ 3: ถ้ามีการแนบรูปใหม่มา ให้วนลูปอัปโหลด
        if (hasNewFiles)
        {
            foreach (var file in productDto.Files)
            {
                if (file.Length > 0)
                {
                    // ส่ง SD.ProductImgPath เข้าไปเป็นพารามิเตอร์ตัวที่ 2
                    var url = await fileUpload.UploadFile(file, SD.ProductImgPath);
                    uploadedImageUrls.Add(url);
                }
            }
        }

        mapper.Map(productDto, product);

        // จัดการ URL หลังถูก AutoMapper ทับ
        if (hasNewFiles)
        {
            product.ImageUrl = string.Join(",", uploadedImageUrls); // ใช้รูปใหม่
        }
        else
        {
            product.ImageUrl = oldPictureUrl; // ถ้ารูปไม่เปลี่ยน ให้ใช้ URL เดิม
        }

        unit.Repository<Product>().Update(product);

        if (await unit.Complete())
        {
            // ถ้าเซฟสำเร็จ และมีรูปใหม่ ให้หั่นคอมม่าลบรูปเก่าทิ้งให้หมด
            if (hasNewFiles && !string.IsNullOrEmpty(oldPictureUrl))
            {
                var oldUrls = oldPictureUrl.Split(',');
                foreach (var url in oldUrls)
                {
                    fileUpload.DeleteFile(url);
                }
            }
            return Ok(mapper.Map<Product, ProductToReturnDto>(product));
        }

        // ถ้าระบบ Error ให้ลบรูปใหม่ทิ้ง
        if (hasNewFiles)
        {
            foreach (var url in uploadedImageUrls) fileUpload.DeleteFile(url);
        }

        return BadRequest(new ApiErrorResponse(400, "เกิดข้อผิดพลาดในการอัปเดตสินค้า", null));
    }

    [HttpDelete("{id}")]
    [Authorize]
    public async Task<ActionResult> DeleteProduct(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var product = await unit.Repository<Product>().GetByIdAsync(id);
        if (product == null) return NotFound(new ApiErrorResponse(404, "ไม่พบข้อมูลสินค้า", null));

        var shopSpec = new ShopByUserIdSpecification(userId);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(shopSpec);

        if (shop == null || product.ShopId != shop.Id)
            return Unauthorized(new ApiErrorResponse(401, "คุณไม่มีสิทธิ์ลบสินค้านี้", null));

        // ==========================================
        // ⭐️ 1. เปลี่ยนเป็นการซ่อน (Soft Delete)
        // ==========================================
        product.Quantity = 0;
        product.Status = ProductStatus.Inactive; // เปลี่ยนสถานะเป็น Inactive (ซ่อน)

        // ==========================================
        // ⭐️ 2. กวาดล้างสินค้าออกจากตะกร้าของทุกคน
        // ==========================================
        var allCarts = await unit.Repository<Cart>().ListAllAsync();
        foreach (var cart in allCarts)
        {
            var cartItem = cart.CartItems?.FirstOrDefault(ci => ci.ProductId == id);
            if (cartItem != null)
            {
                cart.CartItems!.Remove(cartItem);
                if (cart.CartItems.Count == 0) unit.Repository<Cart>().Remove(cart);
                else unit.Repository<Cart>().Update(cart);
            }
        }

        // ==========================================
        // ⭐️ 3. ยกเลิกข้อเสนอแลกของที่ค้างอยู่ (Pending)
        // ==========================================
        var pendingExchanges = await unit.Repository<ExchangeRequest>().ListAllAsync();
        var exchangesToCancel = pendingExchanges.Where(e =>
            (e.OwnerProductId == id || e.OfferedProductId == id) &&
            e.Status == ExchangeStatus.Pending).ToList();

        foreach (var exchange in exchangesToCancel)
        {
            exchange.Status = ExchangeStatus.Cancelled;
            unit.Repository<ExchangeRequest>().Update(exchange);
        }

        // อัปเดตข้อมูลสินค้าแทนการลบ (Remove)
        unit.Repository<Product>().Update(product);

        if (await unit.Complete())
        {
            // 💡 ลบโค้ดหั่น String และลบรูป (DeleteFile) ออก 
            // เพื่อรักษาไฟล์รูปไว้ให้ประวัติออเดอร์เก่าๆ ดึงไปโชว์ได้
            return Ok(new { message = "ลบสินค้าสำเร็จ" });
        }

        return BadRequest(new ApiErrorResponse(400, "เกิดข้อผิดพลาดในการลบสินค้า", null));
    }
}