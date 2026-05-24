using Core.Entities.Enum;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities.OrderAggregate
{
    public class Order:BaseEntity
    {


        public string BuyerId { get; set; }

        public int ShopId { get; set; }

        public int AddressId { get; set; }

        public string? TrackingNumber { get; set; }

        public string? ShippingProvider { get; set; }

        public decimal TotalAmount { get; set; }

        public OrderStatus Status { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public AppUser Buyer { get; set; }

        public Shop Shop { get; set; }

        public Address Address { get; set; }

        public ICollection<OrderItem>? OrderItems { get; set; }

        public string? PaymentIntentId { get; set; }
    }

}
