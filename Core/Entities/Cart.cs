using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities
{
    public class Cart: BaseEntity
    {

        public string UserId { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public DateTime UpdatedAt { get; set; } = DateTime.Now;

        public AppUser User { get; set; }

        public ICollection<CartItem>? CartItems { get; set; }

        public string? PaymentIntentId { get; set; }
        public string? ClientSecret { get; set; }

    }
}
