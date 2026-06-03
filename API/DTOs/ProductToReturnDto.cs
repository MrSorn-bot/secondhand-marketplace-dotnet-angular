namespace API.DTOs
{
    public class ProductToReturnDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string? Description { get; set; }

        public decimal Price { get; set; }
        public decimal? OriginalPrice { get; set; }

        public int ConditionGrade { get; set; }
        public string? DefectDescription { get; set; }
        public string? UsageDuration { get; set; }

        public bool IsAccessoriesComplete { get; set; }
        public bool HasWarranty { get; set; }
        public DateTime? WarrantyExpiryDate { get; set; }

        public bool ExchangeAvailable { get; set; }
        public string? ExchangePreference { get; set; }

        public int Status { get; set; }
        public int Quantity { get; set; }
        public string? ImageUrl { get; set; }

        // ดึงมาแค่ชื่อ ไม่เอามาทั้ง Object Entity
        public int ShopId { get; set; }

        public string ShopName { get; set; }
        public string CategoryName { get; set; }
        public string SellerId { get; set; }
        public string? ShopProvince { get; set; } // ดึงจังหวัดของร้านมาโชว์

        // ⭐️ ข้อมูลรีวิว
        public double AverageRating { get; set; } // ดาวเฉลี่ย
        public int TotalReviews { get; set; } // จำนวนรีวิวทั้งหมด
        public List<ReviewDto>? Reviews { get; set; }
    }
}