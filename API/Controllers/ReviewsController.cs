using API.DTOs;
using API.DTOs.CreateDtos;
using AutoMapper;
using Core.Entities;
using Core.Entities.Communication;
using Core.Interface;
using Core.Interface.Specifications;
using Core.Interfaces;
using Core.Specifications;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers;

// ⭐️ 1. เปลี่ยนมาสืบทอดจาก BaseApiController และใช้ Primary Constructor ให้โค้ดคลีนขึ้น
public class ReviewsController(IUnitOfWork unitOfWork, IMapper mapper, IFileUpload fileUpload) : BaseApiController
{
    // ==========================================
    // 1. [READ] ดึงรีวิวทั้งหมดของร้านค้านั้นๆ
    // ==========================================
    // ==========================================
    // 1. [READ] ดึงรีวิวทั้งหมดของร้านค้านั้นๆ
    // ==========================================
    [HttpGet("shop/{shopId}")]
    public async Task<ActionResult<IReadOnlyList<ReviewDto>>> GetReviewsForShop(int shopId)
    {
        // ⭐️ เปลี่ยนบรรทัดนี้ ให้ส่ง id และคำว่า "shop" ไป
        var spec = new ReviewsWithUserSpecification(shopId, "shop");
        var reviews = await unitOfWork.Repository<Review>().ListAsync(spec);

        return Ok(mapper.Map<IReadOnlyList<Review>, IReadOnlyList<ReviewDto>>(reviews));
    }

    // ==========================================
    // 2. [READ] ดึงรีวิวแบบเจาะจง 1 รายการ
    // ==========================================
    [HttpGet("{id}")]
    public async Task<ActionResult<ReviewDto>> GetReview(int id)
    {
        var review = await unitOfWork.Repository<Review>().GetByIdAsync(id);
        if (review == null) return NotFound("ไม่พบรีวิวนี้ในระบบ");

        return Ok(mapper.Map<Review, ReviewDto>(review));
    }

    // ==========================================
    // 3. [CREATE] สร้างรีวิวให้ "สินค้า"
    // ==========================================
    // ==========================================
    // [CREATE] สร้างรีวิว (รองรับทั้ง สินค้า และ ร้านค้า)
    // ==========================================
    [Authorize]
    [HttpPost]
    public async Task<ActionResult<ReviewDto>> CreateReview([FromForm] ReviewCreateDto reviewDto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        string imageUrl = null;

        if (reviewDto.Image != null)
        {
            imageUrl = await fileUpload.UploadFile(reviewDto.Image, "/images/reviews");
        }

        var review = new Review
        {
            UserId = userId!,
            Rating = reviewDto.Rating,
            Comment = reviewDto.Comment,
            ImageUrl = imageUrl
        };

        // ⭐️ เช็คว่าเป็นการรีวิวสินค้า หรือ รีวิวร้านค้า
        if (reviewDto.ProductId.HasValue)
        {
            // 📌 กรณีที่ 1: รีวิว "สินค้า" (มี ProductId ส่งมา)
            var product = await unitOfWork.Repository<Product>().GetByIdAsync(reviewDto.ProductId.Value);
            if (product == null) return NotFound("ไม่พบสินค้าที่ต้องการรีวิว");

            review.ProductId = product.Id;
            review.ShopId = product.ShopId; // ดึง ShopId มาจากตัวสินค้าเลย
        }
        else if (reviewDto.ShopId.HasValue)
        {
            // 📌 กรณีที่ 2: รีวิว "ร้านค้า" โดยตรง (ไม่มี ProductId ส่งมา)
            var shop = await unitOfWork.Repository<Shop>().GetByIdAsync(reviewDto.ShopId.Value);
            if (shop == null) return NotFound("ไม่พบร้านค้าที่ต้องการรีวิว");

            review.ShopId = shop.Id;
            review.ProductId = null; // ปล่อยว่างไว้
        }
        else
        {
            // ถ้าไม่ส่งมาทั้งคู่ ให้ตีกลับ
            return BadRequest("กรุณาระบุรหัสสินค้า หรือ รหัสร้านค้าที่ต้องการรีวิว");
        }

        unitOfWork.Repository<Review>().Add(review);

        if (await unitOfWork.Complete())
        {
            return Ok(mapper.Map<Review, ReviewDto>(review));
        }

        return BadRequest("เกิดข้อผิดพลาด ไม่สามารถบันทึกรีวิวได้");
    }
    // ==========================================
    // ⭐️ 4. [CREATE] สร้างรีวิวให้ "ร้านค้า" โดยตรง (เพิ่มใหม่)
    // ==========================================
    [Authorize]
    [HttpPost("shop-review")]
    public async Task<ActionResult<ReviewDto>> CreateShopReview([FromForm] ShopReviewCreateDto reviewDto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        // เช็คว่ามีร้านค้านี้ในระบบจริงๆ ไหม
        var shop = await unitOfWork.Repository<Shop>().GetByIdAsync(reviewDto.ShopId);
        if (shop == null) return NotFound("ไม่พบร้านค้าที่ต้องการรีวิว");

        string imageUrl = null;

        if (reviewDto.Image != null)
        {
            imageUrl = await fileUpload.UploadFile(reviewDto.Image, "/images/reviews");
        }

        var review = new Review
        {
            ShopId = reviewDto.ShopId,
            ProductId = null, // ⭐️ รีวิวร้านค้า จะไม่มีรหัสสินค้า
            UserId = userId!,
            Rating = reviewDto.Rating,
            Comment = reviewDto.Comment,
            ImageUrl = imageUrl
        };

        unitOfWork.Repository<Review>().Add(review);

        if (await unitOfWork.Complete())
        {
            return Ok(mapper.Map<Review, ReviewDto>(review));
        }

        return BadRequest("เกิดข้อผิดพลาด ไม่สามารถบันทึกรีวิวร้านค้าได้");
    }

    // ==========================================
    // 5. [UPDATE] แก้ไขรีวิว
    // ==========================================
    [Authorize]
    [HttpPut("{id}")]
    public async Task<ActionResult<ReviewDto>> UpdateReview(int id, [FromForm] ReviewCreateDto reviewUpdateDto)
    {
        var review = await unitOfWork.Repository<Review>().GetByIdAsync(id);
        if (review == null) return NotFound("ไม่พบรีวิวที่ต้องการแก้ไข");

        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (review.UserId != userId) return Forbid();

        string imageUrl = review.ImageUrl;

        if (reviewUpdateDto.Image != null)
        {
            if (!string.IsNullOrEmpty(review.ImageUrl))
            {
                fileUpload.DeleteFile(review.ImageUrl);
            }
            imageUrl = await fileUpload.UploadFile(reviewUpdateDto.Image, "/images/reviews");
        }

        review.Rating = reviewUpdateDto.Rating;
        review.Comment = reviewUpdateDto.Comment;
        review.ImageUrl = imageUrl;

        unitOfWork.Repository<Review>().Update(review);

        if (await unitOfWork.Complete())
        {
            return Ok(mapper.Map<Review, ReviewDto>(review));
        }

        return BadRequest("เกิดข้อผิดพลาด อัปเดตรีวิวไม่สำเร็จ");
    }

    // ==========================================
    // 6. [DELETE] ลบรีวิว
    // ==========================================
    [Authorize]
    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteReview(int id)
    {
        var review = await unitOfWork.Repository<Review>().GetByIdAsync(id);
        if (review == null) return NotFound("ไม่พบรีวิวที่ต้องการลบ");

        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (review.UserId != userId) return Forbid();

        if (!string.IsNullOrEmpty(review.ImageUrl))
        {
            fileUpload.DeleteFile(review.ImageUrl);
        }

        unitOfWork.Repository<Review>().Remove(review);

        if (await unitOfWork.Complete())
        {
            return Ok();
        }

        return BadRequest("เกิดข้อผิดพลาด ลบรีวิวไม่สำเร็จ");
    }
}