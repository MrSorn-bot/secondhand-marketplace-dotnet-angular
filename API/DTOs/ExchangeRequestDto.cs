using Core.Entities.Enum;

namespace API.DTOs
{
    public class ExchangeRequestDto
    {
        public int Id { get; set; }
        public string RequesterId { get; set; }

        // ==========================================
        // 🔹 ฝั่งร้านค้า: สินค้าที่ลูกค้าอยากได้ (Owner)
        // ==========================================
        public int OwnerProductId { get; set; }
        public string OwnerProductName { get; set; }
        public string OwnerProductImage { get; set; }
        public decimal OwnerProductPrice { get; set; }        // ⭐️ เพิ่มราคา
        public string OwnerProductCondition { get; set; }     // ⭐️ เพิ่มสภาพ
        public string OwnerId { get; set; }
        public string OwnerShopName { get; set; }
        public string OwnerAddress { get; set; }              // พิกัดนัดรับฝั่งเจ้าของร้าน

        // ==========================================
        // 🔸 ฝั่งลูกค้า: สินค้าที่นำมาเสนอแลก (Offered)
        // ==========================================
        public int OfferedProductId { get; set; }
        public string OfferedProductName { get; set; }
        public string OfferedProductImage { get; set; }
        public decimal OfferedProductPrice { get; set; }      // ⭐️ เพิ่มราคา
        public string OfferedProductCondition { get; set; }   // ⭐️ เพิ่มสภาพ
        public string RequesterAddress { get; set; }          // พิกัดนัดรับฝั่งคนส่งคำขอแลก

        // ==========================================
        // 📌 ข้อมูลของคำขอ (Request Info)
        // ==========================================
        public string? Message { get; set; }
        public ExchangeStatus Status { get; set; } = ExchangeStatus.Pending;
        public DateTime CreatedAt { get; set; }
    }

    public class CreateExchangeDto
    {
        public int OwnerProductId { get; set; }
        public int OfferedProductId { get; set; }
        public string? Message { get; set; }
    }
}