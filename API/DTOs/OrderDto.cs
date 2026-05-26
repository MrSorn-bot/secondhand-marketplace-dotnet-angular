using System;
using System.Collections.Generic;

namespace API.DTOs
{
    public class OrderDto
    {
        public int Id { get; set; }
        public string ShopName { get; set; }
        public decimal TotalAmount { get; set; }
        public string Status { get; set; } // ใช้ string แทน Enum เพื่อให้ Client อ่านง่าย
        public string? TrackingNumber { get; set; }
        public string? ShippingProvider { get; set; }
        public DateTime CreatedAt { get; set; }
        public OrderShippingAddressDto ShippingAddress { get; set; }

        // แนบรายการสินค้าไปกับบิลด้วย
        public List<OrderItemDto> OrderItems { get; set; }
    }

    public class OrderItemDto
    {
        public int ProductId { get; set; }
        public string ProductName { get; set; }
        public string ProductImageUrl { get; set; }

        public string ConditionGrade { get; set; }

        // ⭐️ ขาดตัวนี้ครับ! เพิ่มเข้ามาเพื่อให้ใบเสร็จโชว์ตำหนิได้
        public string? DefectDescription { get; set; }

        public decimal Price { get; set; }
        public int Quantity { get; set; }
    }
}