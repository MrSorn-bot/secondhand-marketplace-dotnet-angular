using System;
using System.Collections.Generic;

namespace API.DTOs
{
    public class ChatDto
    {
        public int Id { get; set; }

        // ข้อมูลของฝั่งตรงข้าม (คู่สนทนา) เพื่อนำไปโชว์ชื่อและรูปโปรไฟล์ใน List
        public string PartnerId { get; set; }
        public string PartnerName { get; set; }

        // ข้อความล่าสุดที่คุยกัน (เอาไว้โชว์พรีวิวใต้ชื่อ)
        public string? LastMessage { get; set; }
        public DateTime? LastMessageSentAt { get; set; }

        public int? ProductId { get; set; }
        public string? ProductName { get; set; }
        public string? ProductImageUrl { get; set; }

        public int? ExchangeRequestId { get; set; }
        public bool IsExchange => ExchangeRequestId.HasValue; // ตัวแปรบอกว่าเป็นแชทแลกของใช่หรือไม่ (True/False)

        // จำนวนข้อความที่ยังไม่ได้อ่าน
        public int UnreadCount { get; set; }
        public string? ProductOwnerId { get; set; } // ⭐️ เอาไว้บอก Angular ว่าใครคือเจ้าของสินค้า
        public DateTime CreatedAt { get; set; }

        // ดึงข้อความทั้งหมดในห้องแชทนี้ (ใช้ตอนกดเข้าห้องแชท)
        public List<MessageDto> Messages { get; set; } = new List<MessageDto>();
    }
}