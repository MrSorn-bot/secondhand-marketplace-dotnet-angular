using System;

namespace API.DTOs
{
    public class MessageDto
    {
        public int Id { get; set; }
        public int ChatId { get; set; }
        public string SenderId { get; set; }
        public string SenderName { get; set; } // ชื่อคนส่งเพื่อนำไปโชว์ใน UI
        public string MessageType { get; set; }
        public string? MessageText { get; set; }
        public string? ImageUrl { get; set; }
        public DateTime SentAt { get; set; }
        public bool IsRead { get; set; }
        public bool IsDeleted { get; set; }
        public bool IsEdited { get; set; }
    }
}