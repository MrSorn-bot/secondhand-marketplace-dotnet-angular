namespace API.DTOs
{
    public class ExchangeRequestDto
    {
        public int Id { get; set; }
        public string RequesterId { get; set; }

        // สินค้าของร้านค้า (ที่ลูกค้าอยากได้)
        public int OwnerProductId { get; set; }
        public string OwnerProductName { get; set; }
        public string OwnerProductImage { get; set; }

        // สินค้าของลูกค้า (ที่เอามาเสนอแลก)
        public int OfferedProductId { get; set; }
        public string OfferedProductName { get; set; }
        public string OfferedProductImage { get; set; }

        public string? Message { get; set; }
        public string Status { get; set; } // Pending, Accepted, Rejected
        public DateTime CreatedAt { get; set; }
    }

    public class CreateExchangeDto
    {
        public int OwnerProductId { get; set; }
        public int OfferedProductId { get; set; }
        public string? Message { get; set; }
    }
}