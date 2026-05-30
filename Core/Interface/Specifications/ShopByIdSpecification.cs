using Core.Entities;
using Core.Specifications;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interface.Specifications
{
    public class ShopByIdSpecification : BaseSpecification<Shop>
    {
        public ShopByIdSpecification(int id) : base(x => x.Id == id)
        {
            AddInclude(x => x.ShopAddress); // ดึงข้อมูลที่อยู่ร้านมาด้วย
        }
    }
}
