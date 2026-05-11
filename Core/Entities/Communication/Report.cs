using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities.Communication
{
    public class Report:BaseEntity
    {
       

        public string ReporterId { get; set; }

        public int ProductId { get; set; }

        public string Reason { get; set; }

        public string Status { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public AppUser Reporter { get; set; }

        public Product Product { get; set; }
    }
}
