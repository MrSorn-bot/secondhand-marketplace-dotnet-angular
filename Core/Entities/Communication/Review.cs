using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities.Communication
{
    public class Review:BaseEntity
    {

        public int ShopId { get; set; }
        public Shop Shop { get; set; }

        public int ProductId { get; set; }
        public Product Product { get; set; }


        public string UserId { get; set; }
        public AppUser User { get; set; }


        public int Rating { get; set; }

        public string? Comment { get; set; }

        public string? ImageUrl { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;


    }
}
