using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities
{
    public class Shop:BaseEntity
    {

        public string UserId { get; set; }

        public string ShopName { get; set; }

        public string? Description { get; set; }

        public string? Logo { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public AppUser User { get; set; }

        public ICollection<Product>? Products { get; set; }
    }
}
