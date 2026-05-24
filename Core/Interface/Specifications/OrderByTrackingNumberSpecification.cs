using Core.Entities.OrderAggregate;

namespace Core.Specifications
{
    public class OrderByTrackingNumberSpecification : BaseSpecification<Order>
    {
        public OrderByTrackingNumberSpecification(string trackingNumber)
            : base(o => o.TrackingNumber == trackingNumber)
        {
            AddInclude(o => o.Shop);             // ไปดึงตาราง Shop มาด้วย
            AddInclude(o => o.OrderItems);       // ไปดึงตาราง OrderItem มาด้วย
            AddInclude("OrderItems.Product");    // ทะลุ OrderItem ไปดึงตาราง Product มาด้วย
        }
    }
}