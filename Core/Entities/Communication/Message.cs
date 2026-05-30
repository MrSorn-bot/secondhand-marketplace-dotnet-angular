using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities.Communication
{
    public class Message:BaseEntity
    {
       

        public int ChatId { get; set; }
        public Chat Chat { get; set; }
        public AppUser Sender { get; set; }

        public string SenderId { get; set; }

        public string MessageType { get; set; }

        public string? MessageText { get; set; }

        public string? ImageUrl { get; set; }

        public DateTime SentAt { get; set; } = DateTime.Now;

        public bool IsRead { get; set; } = false;

        public bool IsDeleted { get; set; } = false; // สำหรับลบข้อความ (Soft Delete)
        public bool IsEdited { get; set; } = false;  // สำหรับบอกว่าข้อความนี้ถูกแก้ไขแล้ว

    }
}
