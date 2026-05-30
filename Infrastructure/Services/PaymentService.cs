using Core.Entities;
using Core.Interface.Specifications;
using Core.Interfaces;
using Core.Specifications; // อย่าลืมใส่เพื่อให้เรียก Spec ได้
using Microsoft.Extensions.Configuration;
using Stripe;

namespace Infrastructure.Services;

public class PaymentService(IConfiguration config, IUnitOfWork unit) : IPaymentService
{
    public async Task<Cart?> CreateOrUpdatePaymentIntent(string userId)
    {
        StripeConfiguration.ApiKey = config["StripeSettings:SecretKey"];

        
        var spec = new CartWithItemsSpecification(userId);
        var cart = await unit.Repository<Cart>().GetEntityWithSpec(spec);


        if (cart == null || cart.CartItems == null || !cart.CartItems.Any()) return null;

        
        long totalAmount = (long)cart.CartItems.Sum(i => i.Quantity * (i.Product.Price * 100));

      

        var service = new PaymentIntentService();
        PaymentIntent? intent = null;

        // 1. ถ้ายังไม่เคยมีบิลเลย -> สร้างใหม่
        if (string.IsNullOrEmpty(cart.PaymentIntentId))
        {
            var options = new PaymentIntentCreateOptions
            {
                Amount = totalAmount,
                Currency = "thb",
                PaymentMethodTypes = ["card", "promptpay"]
            };
            intent = await service.CreateAsync(options);
            cart.PaymentIntentId = intent.Id;
            cart.ClientSecret = intent.ClientSecret;
        }
        else
        {
            // ⭐️ 2. ถ้ามีบิลแล้ว ให้ดึงข้อมูลบิลเก่ามาเช็คสถานะก่อน
            try
            {
                intent = await service.GetAsync(cart.PaymentIntentId);

                if (intent.Status == "succeeded")
                {
                    // ถ้าบิลเก่าจ่ายไปแล้ว สร้างใหม่เลย
                    var options = new PaymentIntentCreateOptions
                    {
                        Amount = totalAmount,
                        Currency = "thb",
                        PaymentMethodTypes = ["card", "promptpay"]
                    };
                    intent = await service.CreateAsync(options);
                    cart.PaymentIntentId = intent.Id;
                    cart.ClientSecret = intent.ClientSecret;
                }
                else
                {
                    // ถ้ายังรอจ่าย ให้อัปเดตยอดเงิน
                    var options = new PaymentIntentUpdateOptions
                    {
                        Amount = totalAmount,
                    };
                    intent = await service.UpdateAsync(cart.PaymentIntentId, options);
                }
            }
            catch (StripeException ex)
            {
                // ⭐️ ดักจับ: ถ้ายอดเงินต่ำกว่าขั้นต่ำของ Stripe (10 บาท)
                if (ex.StripeError?.Code == "amount_too_small")
                {
                    // โยน Error กลับไปให้ Controller แทนที่จะปล่อยให้ระบบพัง
                    throw new Exception("ยอดชำระเงินขั้นต่ำของ Stripe ต้องไม่ต่ำกว่า 10 บาทครับ");
                }

                // ถ้าเป็น Error อื่นๆ (เช่น บิลเก่าหาไม่เจอ) ค่อยสร้างบิลใหม่
                var options = new PaymentIntentCreateOptions
                {
                    Amount = totalAmount,
                    Currency = "thb",
                    PaymentMethodTypes = ["card", "promptpay"]
                };
                intent = await service.CreateAsync(options);
                cart.PaymentIntentId = intent.Id;
                cart.ClientSecret = intent.ClientSecret;
            }

        }

        // 5. บันทึกข้อมูลกลับลงฐานข้อมูล
        unit.Repository<Cart>().Update(cart);
        await unit.Complete();

        return cart;
    }

    public async Task<string> RefundPayment(string paymentIntentId)
    {
        StripeConfiguration.ApiKey = config["StripeSettings:SecretKey"];
        var refundOptions = new RefundCreateOptions
        {
            PaymentIntent = paymentIntentId
        };

        var refundService = new RefundService();
        var result = await refundService.CreateAsync(refundOptions);

        return result.Status;
    }
}