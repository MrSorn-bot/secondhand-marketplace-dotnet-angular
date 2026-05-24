using API.DTOs;
using AutoMapper;
using Core.Entities.Enum;
using Core.Entities.OrderAggregate;
using Core.Interfaces;
using Core.Specifications;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Stripe;
using System.Security.Claims;

namespace API.Controllers
{
    public class PaymentsController(IPaymentService paymentService,
        IUnitOfWork unit,
        IMapper mapper, // ⭐️ นำ AutoMapper มาใช้เพื่อแปลงกลับเป็น CartDto
        IConfiguration config,
        ILogger<PaymentsController> logger) : BaseApiController
    {
        private readonly string _whSecret = config["StripeSettings:WhSecret"]!;

        [Authorize]
        [HttpPost("create-payment-intent")]
        public async Task<ActionResult<CartDto>> CreateOrUpdatePaymentIntent()
        {
            // ดึง UserId จาก Token ปัจจุบัน
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var cart = await paymentService.CreateOrUpdatePaymentIntent(userId!);

            if (cart == null) return BadRequest("เกิดข้อผิดพลาด หรือตะกร้าของคุณว่างเปล่า");

            // ส่งข้อมูลกลับไปให้หน้าบ้าน (Angular) โดยแปลงเป็น DTO เพื่อความปลอดภัย
            return Ok(mapper.Map<CartDto>(cart));
        }

        [HttpPost("webhook")]
        public async Task<IActionResult> StripeWebhook()
        {
            var json = await new StreamReader(Request.Body).ReadToEndAsync();

            try
            {
                var stripeEvent = EventUtility.ConstructEvent(json, Request.Headers["Stripe-Signature"], _whSecret);

                if (stripeEvent.Data.Object is not PaymentIntent intent)
                {
                    return BadRequest("Invalid event data.");
                }

                if (intent.Status == "succeeded")
                {
                    // ⭐️ หา Order ในระบบคุณด้วย PaymentIntentId ที่ Stripe ส่งมาบอกว่าจ่ายสำเร็จแล้ว
                    var spec = new OrderByPaymentIntentIdSpecification(intent.Id);
                    var order = await unit.Repository<Order>().GetEntityWithSpec(spec);

                    if (order != null)
                    {
                        order.Status = OrderStatus.PaymentReceived; // อัปเดตสถานะเป็น "จ่ายเงินแล้ว"
                        unit.Repository<Order>().Update(order);
                        await unit.Complete();

                        // (อนาคตค่อยเอา SignalR มาส่งแจ้งเตือนตรงนี้ได้ครับ)
                    }
                }

                return Ok();
            }
            catch (StripeException ex)
            {
                logger.LogError(ex, "Stripe webhook error");
                return StatusCode(StatusCodes.Status500InternalServerError, "Webhook error");
            }
        }
    }
}