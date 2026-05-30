using API.DTOs;
using API.DTOs.CreateDtos;
using AutoMapper;
using Core.Entities;
using Core.Entities.Communication;
using Core.Interface; // ⭐️ สำหรับ IFileUpload
using Core.Interface.Specifications;
using Core.Interfaces;
using Core.Specifications;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReviewsController : ControllerBase
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly IFileUpload _fileUpload; // ⭐️ ประกาศตัวแปร FileUpload

        // ⭐️ ฉีด IFileUpload เข้ามาใน Constructor
        public ReviewsController(IUnitOfWork unitOfWork, IMapper mapper, IFileUpload fileUpload)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _fileUpload = fileUpload;
        }

        // ==========================================
        // 1. [READ] ดึงรีวิวทั้งหมดของร้านค้านั้นๆ
        // ==========================================
        [HttpGet("shop/{shopId}")]
        public async Task<ActionResult<IReadOnlyList<ReviewDto>>> GetReviewsForShop(int shopId)
        {
            var spec = new ReviewsWithUserSpecification(shopId);
            var reviews = await _unitOfWork.Repository<Review>().ListAsync(spec);

            return Ok(_mapper.Map<IReadOnlyList<Review>, IReadOnlyList<ReviewDto>>(reviews));
        }

        // ==========================================
        // 2. [READ] ดึงรีวิวแบบเจาะจง 1 รายการ
        // ==========================================
        [HttpGet("{id}")]
        public async Task<ActionResult<ReviewDto>> GetReview(int id)
        {
            var review = await _unitOfWork.Repository<Review>().GetByIdAsync(id);
            if (review == null) return NotFound("ไม่พบรีวิวนี้ในระบบ");

            return Ok(_mapper.Map<Review, ReviewDto>(review));
        }

        // ==========================================
        // 3. [CREATE] สร้างรีวิวใหม่พร้อมอัปโหลดรูป
        // ==========================================
        [Authorize]
        [HttpPost]
        // ⭐️ เปลี่ยนมารับค่าแบบ [FromForm] เพราะมีไฟล์แนบมาด้วย
        public async Task<ActionResult<ReviewDto>> CreateReview([FromForm] ReviewCreateDto reviewDto)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var product = await _unitOfWork.Repository<Product>().GetByIdAsync(reviewDto.ProductId);
            if (product == null) return NotFound("ไม่พบสินค้าที่ต้องการรีวิว");

            string imageUrl = null;

            // ⭐️ ถ้ามีรูปแนบมาด้วย ให้เรียกใช้ FileUpload Service
            if (reviewDto.Image != null)
            {
                // บันทึกรูปลงในโฟลเดอร์ wwwroot/images/reviews
                imageUrl = await _fileUpload.UploadFile(reviewDto.Image, "/images/reviews");
            }

            var review = new Review
            {
                ProductId = reviewDto.ProductId,
                ShopId = product.ShopId,
                UserId = userId!,
                Rating = reviewDto.Rating,
                Comment = reviewDto.Comment,
                ImageUrl = imageUrl // ใส่ URL รูปที่อัปโหลดเสร็จแล้ว
            };

            _unitOfWork.Repository<Review>().Add(review);

            if (await _unitOfWork.Complete())
            {
                return Ok(_mapper.Map<Review, ReviewDto>(review));
            }

            return BadRequest("เกิดข้อผิดพลาด ไม่สามารถบันทึกรีวิวได้");
        }

        // ==========================================
        // 4. [UPDATE] แก้ไขรีวิว (อัปเดตรูปใหม่)
        // ==========================================
        [Authorize]
        [HttpPut("{id}")]
        public async Task<ActionResult<ReviewDto>> UpdateReview(int id, [FromForm] ReviewCreateDto reviewUpdateDto)
        {
            var review = await _unitOfWork.Repository<Review>().GetByIdAsync(id);
            if (review == null) return NotFound("ไม่พบรีวิวที่ต้องการแก้ไข");

            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (review.UserId != userId) return Forbid();

            string imageUrl = review.ImageUrl;

            // ⭐️ ถ้าลูกค้าอัปโหลดรูปใหม่มาเปลี่ยน
            if (reviewUpdateDto.Image != null)
            {
                // ลบรูปเก่าทิ้งก่อน (ถ้ามี) จะได้ไม่เปลืองพื้นที่เซิร์ฟเวอร์
                if (!string.IsNullOrEmpty(review.ImageUrl))
                {
                    _fileUpload.DeleteFile(review.ImageUrl);
                }

                // อัปโหลดรูปใหม่
                imageUrl = await _fileUpload.UploadFile(reviewUpdateDto.Image, "/images/reviews");
            }

            review.Rating = reviewUpdateDto.Rating;
            review.Comment = reviewUpdateDto.Comment;
            review.ImageUrl = imageUrl;

            _unitOfWork.Repository<Review>().Update(review);

            if (await _unitOfWork.Complete())
            {
                return Ok(_mapper.Map<Review, ReviewDto>(review));
            }

            return BadRequest("เกิดข้อผิดพลาด อัปเดตรีวิวไม่สำเร็จ");
        }

        // ==========================================
        // 5. [DELETE] ลบรีวิว (และลบรูปออกจากระบบ)
        // ==========================================
        [Authorize]
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteReview(int id)
        {
            var review = await _unitOfWork.Repository<Review>().GetByIdAsync(id);
            if (review == null) return NotFound("ไม่พบรีวิวที่ต้องการลบ");

            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (review.UserId != userId) return Forbid();

            // ⭐️ ลบรูปภาพออกจากเซิร์ฟเวอร์ด้วย (ถ้ามี)
            if (!string.IsNullOrEmpty(review.ImageUrl))
            {
                _fileUpload.DeleteFile(review.ImageUrl);
            }

            _unitOfWork.Repository<Review>().Remove(review);

            if (await _unitOfWork.Complete())
            {
                return Ok();
            }

            return BadRequest("เกิดข้อผิดพลาด ลบรีวิวไม่สำเร็จ");
        }
    }
}