using Core.Entities.OrderAggregate;

namespace Core.Specifications
{
    public class OrdersSpecification : BaseSpecification<Order>
    {
        // ใช้สำหรับดึงประวัติคำสั่งซื้อของผู้ซื้อ (Buyer)
        public OrdersSpecification(string buyerId)
            : base(o => o.BuyerId == buyerId)
        {
            AddInclude(o => o.Shop);
            AddInclude(o => o.OrderItems);
            AddInclude("OrderItems.Product");
            AddOrderByDescending(o => o.CreatedAt); // ออเดอร์ล่าสุดอยู่บนสุด
        }
        public OrdersSpecification(string paymentIntentId, bool isPaymentIntent) : base(x => x.PaymentIntentId == paymentIntentId)
        {
            AddInclude("OrderItems");
            AddInclude("DeliveryMethod");
        }

        // ใช้สำหรับดึงรายละเอียดรายออเดอร์ตาม ID
        public OrdersSpecification(int id)
            : base(o => o.Id == id)
        {
            AddInclude(o => o.Shop);
            AddInclude(o => o.OrderItems);
            AddInclude("OrderItems.Product");
        }

        // ใช้สำหรับดึงรายการคำสั่งซื้อที่เข้ามาในร้านค้า (Shop)
        public OrdersSpecification(int shopId, bool isShop)
            : base(o => o.ShopId == shopId)
        {
            AddInclude(o => o.Shop);
            AddInclude(o => o.OrderItems);
            AddInclude("OrderItems.Product");
            AddOrderByDescending(o => o.CreatedAt);
        }
    }
}