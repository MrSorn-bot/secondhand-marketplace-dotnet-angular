using API.DTOs;
using AutoMapper;
using Core.Entities.Enum;
using Core.Entities.OrderAggregate;
using Core.Interface.Specifications;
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

                // ใน PaymentsController.cs -> StripeWebhook()
                if (intent.Status == "succeeded")
                {
                    var spec = new OrderByPaymentIntentIdSpecification(intent.Id);
                    var order = await unit.Repository<Order>().GetEntityWithSpec(spec);

                    if (order != null)
                    {
                        order.Status = OrderStatus.PaymentReceived;
                        unit.Repository<Order>().Update(order);

                        // ⭐️ เพิ่มจุดลบตะกร้าตรงนี้:
                        var cartSpec = new CartWithItemsSpecification(order.BuyerId);
                        var cart = await unit.Repository<Cart>().GetEntityWithSpec(cartSpec);

                        if (cart != null)
                        {
                            unit.Repository<Cart>().Remove(cart);
                        }

                        await unit.Complete(); // บันทึกการอัปเดตสถานะและการลบตะกร้า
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