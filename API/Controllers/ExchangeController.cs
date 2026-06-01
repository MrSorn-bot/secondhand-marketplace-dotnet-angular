using API.DTOs;
using AutoMapper;
using Core.Entities;
using Core.Entities.Communication;
using Core.Entities.Enum;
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

            var targetProduct = await unit.Repository<Product>().GetByIdAsync(dto.OwnerProductId);
            if (targetProduct == null || !targetProduct.ExchangeAvailable)
                return BadRequest("สินค้านี้ไม่ได้เปิดรับข้อเสนอแลกเปลี่ยนครับ");

            var targetShop = await unit.Repository<Shop>().GetByIdAsync(targetProduct.ShopId);
            if (targetShop != null && targetShop.UserId == userId)
            {
                return BadRequest("คุณไม่สามารถยื่นข้อเสนอแลกเปลี่ยน หรือซื้อสินค้าของตัวเองได้ครับ");
            }

            var myProduct = await unit.Repository<Product>().GetByIdAsync(dto.OfferedProductId);
            if (myProduct == null)
                return BadRequest("ไม่พบสินค้าของคุณที่ต้องการนำมาเสนอแลก");

            var duplicateSpec = new PendingExchangeRequestSpec(userId!, dto.OwnerProductId);
            var existingRequests = await unit.Repository<ExchangeRequest>().ListAsync(duplicateSpec);

            if (existingRequests.Any())
            {
                return BadRequest("คุณได้ยื่นข้อเสนอสำหรับสินค้านี้ไปแล้ว และกำลังรอเจ้าของร้านพิจารณาครับ");
            }

            var request = new ExchangeRequest
            {
                RequesterId = userId!,
                OwnerProductId = dto.OwnerProductId,
                OfferedProductId = dto.OfferedProductId,
                Message = dto.Message,
                Status = ExchangeStatus.Pending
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
            var spec = new ExchangeRequestSpecification(userId!);
            var requests = await unit.Repository<ExchangeRequest>().ListAsync(spec);
            var data = mapper.Map<IReadOnlyList<ExchangeRequest>, IReadOnlyList<ExchangeRequestDto>>(requests);
            return Ok(data);
        }

        // ==========================================
        // 5. สำหรับแอดมิน: ดูข้อเสนอทั้งหมดในระบบ
        // ==========================================
        [HttpGet("all")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IReadOnlyList<ExchangeRequestDto>>> GetAllExchangeRequestsInSystem()
        {
            var spec = new ExchangeRequestSpecification();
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

            var isRequester = request.RequesterId == userId;
            var isOwner = request.OwnerProduct?.Shop?.UserId == userId;

            if (!isRequester && !isOwner)
            {
                return Forbid();
            }

            var data = mapper.Map<ExchangeRequest, ExchangeRequestDto>(request);
            return Ok(data);
        }

        // ==========================================
        // ⭐️ 7. อัปเดตสถานะ (รวมฝั่ง "คนขอ" และ "คนถูกขอ")
        // ==========================================
        [HttpPut("{id}/status")]
        public async Task<ActionResult> UpdateExchangeStatus(int id, [FromBody] ExchangeStatus status)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            // ⭐️ ต้องดึงด้วย Specification เพื่อให้มัน Include ค่า OwnerProduct.Shop ออกมาได้
            var spec = new ExchangeRequestSpecification(id);
            var request = await unit.Repository<ExchangeRequest>().GetEntityWithSpec(spec);

            if (request == null) return NotFound(new { message = "ไม่พบข้อเสนอนี้" });

            // ⭐️ ตรวจสอบสิทธิ์
            var isRequester = request.RequesterId == userId;                      // ฝั่งคนขอ
            var isOwner = request.OwnerProduct?.Shop?.UserId == userId;           // ฝั่งคนถูกขอ (ผู้ขาย)

            if (!isRequester && !isOwner)
                return Unauthorized(new { message = "คุณไม่มีสิทธิ์อัปเดตสถานะของข้อเสนอนี้" });

            // ป้องกันการแก้ไขซ้ำซ้อนถ้าสถานะจบไปแล้ว
            if (request.Status == ExchangeStatus.Completed || request.Status == ExchangeStatus.Failed || request.Status == ExchangeStatus.Rejected || request.Status == ExchangeStatus.Cancelled)
            {
                return BadRequest(new { message = "ข้อเสนอนี้สิ้นสุดไปแล้ว ไม่สามารถเปลี่ยนสถานะได้อีก" });
            }

            // อัปเดตสถานะ
            request.Status = status;
            unit.Repository<ExchangeRequest>().Update(request);

            var targetProduct = await unit.Repository<Product>().GetByIdAsync(request.OwnerProductId);
            var offeredProduct = await unit.Repository<Product>().GetByIdAsync(request.OfferedProductId);

            if (targetProduct != null && offeredProduct != null)
            {
                // 🌟 กรณีที่ 1: ร้านกด "ตอบรับ (Approved)" -> ตัดสต๊อกและเปลี่ยนเป็น Sold
                if (status == ExchangeStatus.Approved)
                {
                    targetProduct.Quantity -= 1;
                    if (targetProduct.Quantity <= 0) targetProduct.Status = Core.Entities.Enum.ProductStatus.Sold;

                    offeredProduct.Quantity -= 1;
                    if (offeredProduct.Quantity <= 0) offeredProduct.Status = Core.Entities.Enum.ProductStatus.Sold;

                    unit.Repository<Product>().Update(targetProduct);
                    unit.Repository<Product>().Update(offeredProduct);

                    // กวาดล้างข้อเสนออื่น ๆ และตะกร้าสินค้า
                    var productsToProcess = new List<Product> { targetProduct, offeredProduct };

                    foreach (var prod in productsToProcess)
                    {
                        if (prod.Quantity <= 0)
                        {
                            var allExchanges = await unit.Repository<ExchangeRequest>().ListAllAsync();
                            var pendingExchanges = allExchanges.Where(e =>
                                (e.OwnerProductId == prod.Id || e.OfferedProductId == prod.Id)
                                && e.Status == ExchangeStatus.Pending
                                && e.Id != request.Id).ToList();

                            foreach (var ex in pendingExchanges)
                            {
                                ex.Status = ExchangeStatus.Cancelled;
                                unit.Repository<ExchangeRequest>().Update(ex);
                            }

                            var allCarts = await unit.Repository<Cart>().ListAllAsync();
                            foreach (var c in allCarts)
                            {
                                var cartItem = c.CartItems?.FirstOrDefault(ci => ci.ProductId == prod.Id);
                                if (cartItem != null)
                                {
                                    c.CartItems!.Remove(cartItem);
                                    if (c.CartItems.Count == 0) unit.Repository<Cart>().Remove(c);
                                    else unit.Repository<Cart>().Update(c);
                                }
                            }
                        }
                    }
                }
                // 💔 กรณีที่ 2: นัดเจอแล้ว "ดีลล่ม (Failed)" -> คืนชีพสต๊อกกลับเป็น Active
                else if (status == ExchangeStatus.Failed)
                {
                    targetProduct.Quantity += 1;
                    targetProduct.Status = Core.Entities.Enum.ProductStatus.Active;

                    offeredProduct.Quantity += 1;
                    offeredProduct.Status = Core.Entities.Enum.ProductStatus.Active;

                    unit.Repository<Product>().Update(targetProduct);
                    unit.Repository<Product>().Update(offeredProduct);
                }
                // 🎉 กรณีที่ 3: สำเร็จ (Completed) -> ไม่ต้องทำอะไรกับสต๊อก เพราะหักไปตั้งแต่ตอน Approved แล้ว
                // ❌ กรณีที่ 4: ปฏิเสธ/ยกเลิก (Rejected/Cancelled) -> ไม่กระทบสต๊อก
            }

            if (await unit.Complete())
                return Ok(new { message = "อัปเดตสถานะสำเร็จ!" });

            return BadRequest(new { message = "เกิดข้อผิดพลาดในการเปลี่ยนสถานะ" });
        }

        // ==========================================
        // 8. ลบข้อเสนอทิ้ง (Delete) - ใช้เฉพาะกรณีที่อยากลบออกจากประวัติ
        // ==========================================
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteExchangeRequest(int id)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var request = await unit.Repository<ExchangeRequest>().GetByIdAsync(id);

            if (request == null) return NotFound("ไม่พบข้อเสนอนี้ในระบบ");

            if (request.RequesterId != userId)
                return Forbid();

            if (request.Status != ExchangeStatus.Pending)
                return BadRequest("ไม่สามารถยกเลิกข้อเสนอที่ถูกพิจารณาไปแล้วได้");

            request.Status = ExchangeStatus.Cancelled;
            unit.Repository<ExchangeRequest>().Update(request);

            if (await unit.Complete())
            {
                return Ok(new { message = "ยกเลิกข้อเสนอสำเร็จ" });
            }

            return BadRequest("เกิดข้อผิดพลาดในการยกเลิกข้อเสนอ");
        }
    }
}