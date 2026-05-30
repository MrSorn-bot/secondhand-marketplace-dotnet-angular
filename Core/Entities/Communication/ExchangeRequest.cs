using Core.Entities.Enum;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities.Communication
{
    public class ExchangeRequest: BaseEntity
    {
        public string RequesterId { get; set; }

        public int OwnerProductId { get; set; }

        public int OfferedProductId { get; set; }

        public string? Message { get; set; }

        public ExchangeStatus Status { get; set; } = ExchangeStatus.Pending;

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public AppUser Requester { get; set; }

        public Product OwnerProduct { get; set; }

        public Product OfferedProduct { get; set; }
    }
}
