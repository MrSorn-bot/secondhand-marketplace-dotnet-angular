using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities.Communication
{
    public class Chat: BaseEntity
    {

        public string User1Id { get; set; }

        public string User2Id { get; set; }
        public int? ProductId { get; set; }
        public Product? Product { get; set; }

        public int? ExchangeRequestId { get; set; }
        public ExchangeRequest? ExchangeRequest { get; set; }


        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public AppUser User1 { get; set; }

        public AppUser User2 { get; set; }

        public ICollection<Message>? Messages { get; set; }
    }
}
