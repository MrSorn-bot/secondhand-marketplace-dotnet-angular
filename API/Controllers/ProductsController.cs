using API.DTOs;
using API.DTOs.CreateDtos;
using API.Errors;
using API.Helpers;
using API.RequestHelpers;
using AutoMapper;
using Core.Entities;
using Core.Interface.Specifications.ProductSpec;
using Core.Interfaces;
using Core.Specifications;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers;

public class ProductsController(IUnitOfWork unit, IMapper mapper) : BaseApiController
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

    [HttpGet("{id}")]
    public async Task<ActionResult<ProductToReturnDto>> GetProduct(int id)
    {
        var spec = new ProductWithCategoryAndShopSpecification(id);
        var product = await unit.Repository<Product>().GetEntityWithSpec(spec);

        if (product == null) return NotFound(new ApiErrorResponse(404, "ไม่พบสินค้านี้ในระบบ", null));

        return Ok(mapper.Map<Product, ProductToReturnDto>(product));
    }

    // ==========================================
    // ส่วนของผู้จำหน่าย (Seller) - ต้อง Login และมีสิทธิ์ Seller
    // ==========================================

    [HttpPost]
    [Authorize(Roles = "Seller")] // บังคับว่าต้องเป็นผู้ขายเท่านั้น
    public async Task<ActionResult<ProductToReturnDto>> CreateProduct(ProductCreateDto productDto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId == null) return Unauthorized();

        // 1. ค้นหาร้านค้าของ Seller คนนี้ก่อน
        var shopSpec = new ShopByUserIdSpecification(userId);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(shopSpec);

        if (shop == null) return BadRequest(new ApiErrorResponse(400, "คุณต้องเปิดร้านค้าก่อนจึงจะเพิ่มสินค้าได้", null));

        // 2. แมป DTO มาเป็น Entity และผูกกับร้านค้า
        var product = mapper.Map<ProductCreateDto, Product>(productDto);
        product.ShopId = shop.Id; // ผูกสินค้าเข้ากับร้านค้า

        // 3. สั่งเพิ่มลง Repository
        unit.Repository<Product>().Add(product);

        // 4. บันทึกข้อมูลด้วย UnitOfWork
        if (await unit.Complete())
        {
            return Ok(mapper.Map<Product, ProductToReturnDto>(product));
        }

        return BadRequest(new ApiErrorResponse(400, "เกิดข้อผิดพลาดในการเพิ่มสินค้า", null));
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Seller")]
    public async Task<ActionResult<ProductToReturnDto>> UpdateProduct(int id, ProductCreateDto productDto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        // 1. ดึงข้อมูลสินค้าที่ต้องการแก้ไข
        var product = await unit.Repository<Product>().GetByIdAsync(id);

        if (product == null) return NotFound(new ApiErrorResponse(404, "ไม่พบข้อมูลสินค้า", null));

        // 2. เช็คสิทธิ์ว่าสินค้านี้เป็นของร้านค้านี้จริงๆ หรือไม่ (ป้องกันร้านอื่นมาแอบแก้)
        var shopSpec = new ShopByUserIdSpecification(userId);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(shopSpec);

        if (shop == null || product.ShopId != shop.Id)
            return Unauthorized(new ApiErrorResponse(401, "คุณไม่มีสิทธิ์แก้ไขสินค้านี้", null));

        // 3. อัปเดตข้อมูล
        mapper.Map(productDto, product); // เอาข้อมูลจาก DTO ไปทับ Entity เดิม
        unit.Repository<Product>().Update(product);

        if (await unit.Complete())
        {
            return Ok(mapper.Map<Product, ProductToReturnDto>(product));
        }

        return BadRequest(new ApiErrorResponse(400, "เกิดข้อผิดพลาดในการอัปเดตสินค้า", null));
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Seller")]
    public async Task<ActionResult> DeleteProduct(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var product = await unit.Repository<Product>().GetByIdAsync(id);
        if (product == null) return NotFound(new ApiErrorResponse(404, "ไม่พบข้อมูลสินค้า", null));

        var shopSpec = new ShopByUserIdSpecification(userId);
        var shop = await unit.Repository<Shop>().GetEntityWithSpec(shopSpec);

        if (shop == null || product.ShopId != shop.Id)
            return Unauthorized(new ApiErrorResponse(401, "คุณไม่มีสิทธิ์ลบสินค้านี้", null));

        unit.Repository<Product>().Remove(product);

        if (await unit.Complete())
        {
            return Ok(new { message = "ลบสินค้าสำเร็จ" });
        }

        return BadRequest(new ApiErrorResponse(400, "เกิดข้อผิดพลาดในการลบสินค้า", null));
    }
}