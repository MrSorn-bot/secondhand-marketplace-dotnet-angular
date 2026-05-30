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
        IMapper mapper,
        IConfiguration config,
        ILogger<PaymentsController> logger) : BaseApiController
    {
        private readonly string _whSecret = config["StripeSettings:WhSecret"]!;

        [Authorize]
        [HttpPost("create-payment-intent")]
        public async Task<ActionResult<CartDto>> CreateOrUpdatePaymentIntent()
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                var cart = await paymentService.CreateOrUpdatePaymentIntent(userId!);

                if (cart == null) return BadRequest(new { message = "เกิดข้อผิดพลาด หรือตะกร้าของคุณว่างเปล่า" });

                return Ok(mapper.Map<CartDto>(cart));
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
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
                    // ⭐️ ดึงออเดอร์ทุกใบที่เกิดจากการจ่ายเงินครั้งนี้
                    var spec = new OrderByPaymentIntentIdSpecification(intent.Id);
                    var orders = await unit.Repository<Order>().ListAsync(spec);

                    if (orders != null && orders.Any())
                    {
                        // ⭐️ วนลูปเปลี่ยนสถานะเป็น "ชำระเงินแล้ว" อย่างเดียว (เพราะหักสต๊อกทำที่ CreateOrder ไปแล้ว)
                        foreach (var order in orders)
                        {
                            order.Status = OrderStatus.PaymentReceived;
                            unit.Repository<Order>().Update(order);
                        }

                        await unit.Complete(); // บันทึกการอัปเดตสถานะลง Database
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