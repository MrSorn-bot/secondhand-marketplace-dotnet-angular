using Core.Entities.Communication;
using Core.Entities.Enum;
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
        public ShopStatus Status { get; set; } = ShopStatus.Active;
        public string? ShopPhoneNumber { get; set; }

        public int? ShopAddressId { get; set; } 
        public Address? ShopAddress { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public AppUser User { get; set; }

        public ICollection<Product>? Products { get; set; }
        public ICollection<Review>? Reviews { get; set; }
    }
}
