namespace API.DTOs
{
    public class ExchangeRequestDto
    {
        public int Id { get; set; }
        public string RequesterName { get; set; } // ชื่อคนขอแลก

        public int OwnerProductId { get; set; }
        public string OwnerProductName { get; set; } // ชื่อสินค้าของร้าน
        public string OwnerProductImageUrl { get; set; }

        public int OfferedProductId { get; set; }
        public string OfferedProductName { get; set; } // ชื่อสินค้าที่เสนอมาแลก
        public string OfferedProductImageUrl { get; set; }

        public string? Message { get; set; }
        public string Status { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
