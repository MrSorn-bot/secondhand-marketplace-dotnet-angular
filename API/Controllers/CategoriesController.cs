using API.DTOs;
using API.Errors;
using AutoMapper;
using Core.Entities;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

public class CategoriesController(IUnitOfWork unit, IMapper mapper) : BaseApiController
{

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<CategoryDto>>> GetCategories()
    {
        var categories = await unit.Repository<Category>().ListAllAsync();
        return Ok(mapper.Map<IReadOnlyList<Category>, IReadOnlyList<CategoryDto>>(categories));
    }


    [HttpGet("{id}")]
    public async Task<ActionResult<CategoryDto>> GetCategory(int id)
    {
        var category = await unit.Repository<Category>().GetByIdAsync(id);

        if (category == null) return NotFound(new ApiErrorResponse(404, "ไม่พบหมวดหมู่นี้", null));

        return Ok(mapper.Map<Category, CategoryDto>(category));
    }


    [HttpPost]
    // [Authorize(Roles = "Admin")] // ปลดคอมเมนต์ตัวนี้ออกเวลาใช้งานจริง ถ้าอยากให้แค่ Admin เพิ่มได้
    public async Task<ActionResult<CategoryDto>> CreateCategory(CategoryCreateDto categoryDto)
    {
        var category = mapper.Map<CategoryCreateDto, Category>(categoryDto);

        unit.Repository<Category>().Add(category);

        if (await unit.Complete())
        {
            return Ok(mapper.Map<Category, CategoryDto>(category));
        }

        return BadRequest(new ApiErrorResponse(400, "เกิดข้อผิดพลาดในการเพิ่มหมวดหมู่", null));
    }


    [HttpPut("{id}")]
    // [Authorize(Roles = "Admin")]
    public async Task<ActionResult<CategoryDto>> UpdateCategory(int id, CategoryCreateDto categoryDto)
    {
        var category = await unit.Repository<Category>().GetByIdAsync(id);

        if (category == null) return NotFound(new ApiErrorResponse(404, "ไม่พบหมวดหมู่ที่ต้องการแก้ไข", null));

        mapper.Map(categoryDto, category);
        unit.Repository<Category>().Update(category);

        if (await unit.Complete())
        {
            return Ok(mapper.Map<Category, CategoryDto>(category));
        }

        return BadRequest(new ApiErrorResponse(400, "เกิดข้อผิดพลาดในการอัปเดตหมวดหมู่", null));
    }


    [HttpDelete("{id}")]
    // [Authorize(Roles = "Admin")]
    public async Task<ActionResult> DeleteCategory(int id)
    {
        var category = await unit.Repository<Category>().GetByIdAsync(id);

        if (category == null) return NotFound(new ApiErrorResponse(404, "ไม่พบหมวดหมู่ที่ต้องการลบ", null));

        unit.Repository<Category>().Remove(category); // ใช้ Remove ตาม GenericRepository ของคุณ

        if (await unit.Complete())
        {
            return Ok(new { message = "ลบหมวดหมู่สำเร็จ" });
        }

        return BadRequest(new ApiErrorResponse(400, "เกิดข้อผิดพลาดในการลบหมวดหมู่", null));
    }
}