using Core.Entities;

namespace Core.Interfaces;

public interface IPaymentService
{
    Task<Cart?> CreateOrUpdatePaymentIntent(string userId);
    Task<string> RefundPayment(string paymentIntentId);
}