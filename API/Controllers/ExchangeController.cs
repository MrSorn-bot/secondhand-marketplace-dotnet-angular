using API.DTOs;
using AutoMapper;
using Core.Entities;
using Core.Entities.Communication;
using Core.Interfaces;
using Core.Specifications;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class ExchangeController(IUnitOfWork unit, IMapper mapper) : ControllerBase
    {
        // ==========================================
        // 1. ลูกค้า "ยื่นข้อเสนอ" แลกเปลี่ยน
        // ==========================================
        [HttpPost]
        public async Task<ActionResult<ExchangeRequestDto>> CreateExchangeRequest(CreateExchangeDto dto)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            // เช็คว่าสินค้าที่อยากได้ เปิดรับแลกหรือไม่?
            var targetProduct = await unit.Repository<Product>().GetByIdAsync(dto.OwnerProductId);
            if (targetProduct == null || !targetProduct.ExchangeAvailable)
                return BadRequest("สินค้านี้ไม่ได้เปิดรับข้อเสนอแลกเปลี่ยนครับ");
            var targetShop = await unit.Repository<Shop>().GetByIdAsync(targetProduct.ShopId);
            if (targetShop != null && targetShop.UserId == userId)
            {
                return BadRequest("คุณไม่สามารถยื่นข้อเสนอแลกเปลี่ยน หรือซื้อสินค้าของตัวเองได้ครับ");
            }
            // เช็คว่าสินค้าที่เอาไปเสนอ เป็นของคนยื่นขอจริงๆ ใช่ไหม?
            var myProduct = await unit.Repository<Product>().GetByIdAsync(dto.OfferedProductId);
            if (myProduct == null)
                return BadRequest("ไม่พบสินค้าของคุณที่ต้องการนำมาเสนอแลก");

            var request = new ExchangeRequest
            {
                RequesterId = userId!,
                OwnerProductId = dto.OwnerProductId,
                OfferedProductId = dto.OfferedProductId,
                Message = dto.Message,
                Status = "Pending" // รอร้านค้าตอบรับ
            };

            unit.Repository<ExchangeRequest>().Add(request);

            if (await unit.Complete())
            {
                return Ok(new { message = "ส่งข้อเสนอแลกเปลี่ยนสำเร็จแล้ว!" });
            }

            return BadRequest("เกิดข้อผิดพลาดในการส่งข้อเสนอ");
        }

        // ==========================================
        // 2. สำหรับผู้ขาย: ดูข้อเสนอที่ "คนอื่นส่งมาขอแลก"
        // ==========================================
        [HttpGet("received")]
        public async Task<ActionResult<IReadOnlyList<ExchangeRequestDto>>> GetReceivedRequests()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var spec = new ExchangeRequestSpecification(userId!, isReceived: true);
            var requests = await unit.Repository<ExchangeRequest>().ListAsync(spec);

            var data = mapper.Map<IReadOnlyList<ExchangeRequest>, IReadOnlyList<ExchangeRequestDto>>(requests);

            return Ok(data);
        }

        // ==========================================
        // 3. สำหรับผู้ซื้อ: ดูข้อเสนอที่ "ตัวเองส่งไปขอแลก"
        // ==========================================
        [HttpGet("sent")]
        public async Task<ActionResult<IReadOnlyList<ExchangeRequestDto>>> GetSentRequests()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var spec = new ExchangeRequestSpecification(userId!, isReceived: false);
            var requests = await unit.Repository<ExchangeRequest>().ListAsync(spec);

            var data = mapper.Map<IReadOnlyList<ExchangeRequest>, IReadOnlyList<ExchangeRequestDto>>(requests);

            return Ok(data);
        }

        // ==========================================
        // 4. ดูประวัติข้อเสนอของฉัน "ทั้งหมด" (รวมส่งและรับ)
        // ==========================================
        [HttpGet("my-all")]
        public async Task<ActionResult<IReadOnlyList<ExchangeRequestDto>>> GetAllMyExchangeRequests()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            // ใช้ Specification แบบรวม (หาทั้งในฐานะคนส่ง และฐานะเจ้าของ)
            var spec = new ExchangeRequestSpecification(userId!);
            var requests = await unit.Repository<ExchangeRequest>().ListAsync(spec);

            var data = mapper.Map<IReadOnlyList<ExchangeRequest>, IReadOnlyList<ExchangeRequestDto>>(requests);

            return Ok(data);
        }

        // ==========================================
        // 5. สำหรับแอดมิน: ดูข้อเสนอทั้งหมดในระบบ
        // ==========================================
        [HttpGet("all")]
        [Authorize(Roles = "Admin")] // 🔒 ดักสิทธิ์ให้เข้าได้เฉพาะแอดมิน
        public async Task<ActionResult<IReadOnlyList<ExchangeRequestDto>>> GetAllExchangeRequestsInSystem()
        {
            var spec = new ExchangeRequestSpecification(); // Constructor ว่างเพื่อดึงทุกอย่าง
            var requests = await unit.Repository<ExchangeRequest>().ListAsync(spec);

            var data = mapper.Map<IReadOnlyList<ExchangeRequest>, IReadOnlyList<ExchangeRequestDto>>(requests);

            return Ok(data);
        }

        // ==========================================
        // 6. ดูรายละเอียดของข้อเสนอแบบเจาะจง ตาม ID
        // ==========================================
        [HttpGet("{id}")]
        public async Task<ActionResult<ExchangeRequestDto>> GetExchangeRequestById(int id)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var spec = new ExchangeRequestSpecification(id);
            var request = await unit.Repository<ExchangeRequest>().GetEntityWithSpec(spec);

            if (request == null) return NotFound("ไม่พบข้อมูลข้อเสนอนี้");

            // 🔒 ตรวจสอบสิทธิ์: ป้องกันไม่ให้คนนอกเข้ามาดูรายการนี้
            var isRequester = request.RequesterId == userId;
            var isOwner = request.OwnerProduct.Shop.UserId == userId;

            // ถ้าคนเรียก API ไม่ใช่คนขอ และไม่ใช่เจ้าของร้าน -> เตะออก
            if (!isRequester && !isOwner)
            {
                return Forbid();
            }

            var data = mapper.Map<ExchangeRequest, ExchangeRequestDto>(request);

            return Ok(data);
        }

        // ==========================================
        // 7. สำหรับผู้ขาย: "กดตอบรับ/ปฏิเสธ" ข้อเสนอ
        // ==========================================
        [HttpPut("{id}/status")]
        public async Task<ActionResult> UpdateExchangeStatus(int id, [FromBody] string status)
        {
            var request = await unit.Repository<ExchangeRequest>().GetByIdAsync(id);
            if (request == null) return NotFound("ไม่พบข้อเสนอนี้");

            // อัปเดตสถานะ (Accepted หรือ Rejected)
            request.Status = status;
            unit.Repository<ExchangeRequest>().Update(request);

            // ระบบอัตโนมัติ: ถ้า "ตอบรับ (Accepted)" ให้ล็อกสถานะสินค้าทั้ง 2 ชิ้นเป็น "Sold" ทันที
            if (status == "Accepted")
            {
                var targetProduct = await unit.Repository<Product>().GetByIdAsync(request.OwnerProductId);
                var offeredProduct = await unit.Repository<Product>().GetByIdAsync(request.OfferedProductId);

                if (targetProduct != null && offeredProduct != null)
                {
                    targetProduct.Quantity = 0;
                    targetProduct.Status = Core.Entities.Enum.ProductStatus.Sold;

                    offeredProduct.Quantity = 0;
                    offeredProduct.Status = Core.Entities.Enum.ProductStatus.Sold;

                    unit.Repository<Product>().Update(targetProduct);
                    unit.Repository<Product>().Update(offeredProduct);
                }
            }

            if (await unit.Complete()) return Ok(new { message = $"เปลี่ยนสถานะเป็น {status} สำเร็จ!" });

            return BadRequest("เกิดข้อผิดพลาดในการเปลี่ยนสถานะ");
        }

        // ==========================================
        // 8. สำหรับผู้ซื้อ: "ยกเลิกข้อเสนอ" (Delete)
        // ==========================================
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteExchangeRequest(int id)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var request = await unit.Repository<ExchangeRequest>().GetByIdAsync(id);

            if (request == null) return NotFound("ไม่พบข้อเสนอนี้ในระบบ");

            // ตรวจสอบสิทธิ์: อนุญาตให้ยกเลิกได้เฉพาะคนที่ส่งข้อเสนอเท่านั้น
            if (request.RequesterId != userId)
                return Forbid();

            // ตรวจสอบเงื่อนไข: ยกเลิกได้เฉพาะตอนที่สถานะยังเป็น Pending (รอพิจารณา)
            if (request.Status != "Pending")
                return BadRequest("ไม่สามารถยกเลิกข้อเสนอที่ถูกผู้ขายพิจารณาไปแล้วได้");

            unit.Repository<ExchangeRequest>().Remove(request);

            if (await unit.Complete())
            {
                return Ok(new { message = "ยกเลิกข้อเสนอสำเร็จ" });
            }

            return BadRequest("เกิดข้อผิดพลาดในการยกเลิกข้อเสนอ");
        }
    }
}