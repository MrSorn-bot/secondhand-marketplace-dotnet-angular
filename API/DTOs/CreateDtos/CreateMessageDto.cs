namespace API.DTOs.CreateDtos
{
    public class CreateMessageDto
    {
        public string ReceiverId { get; set; } // ส่งหาใคร
        public string? MessageText { get; set; } // ข้อความที่พิมพ์
        public List<IFormFile>? Files { get; set; } // รูปภาพ (ถ้ามีการส่งรูป)
        public int? ProductId { get; set; }
        public int? ExchangeRequestId { get; set; }
    }
}
