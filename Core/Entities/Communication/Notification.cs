using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities.Communication
{
    public class Notification:BaseEntity
    {
        

        public string UserId { get; set; }

        public string Title { get; set; }

        public string MessageText { get; set; }

        public bool IsRead { get; set; } = false;

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public AppUser User { get; set; }
    }
}
