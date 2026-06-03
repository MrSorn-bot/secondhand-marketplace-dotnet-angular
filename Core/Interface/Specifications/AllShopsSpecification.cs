using Core.Entities;
using Core.Entities.Enum;
using Core.Specifications;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interface.Specifications
{
    public class AllShopsSpecification : BaseSpecification<Shop>
    {
        public AllShopsSpecification() : base(x => x.Status == ShopStatus.Active)
        {
            AddInclude(x => x.ShopAddress); // ดึงข้อมูลจังหวัด/ที่อยู่ มาโชว์ที่หน้าการ์ดร้านค้า
            AddOrderByDescending(x => x.CreatedAt); // เรียงให้ร้านใหม่ล่าสุดขึ้นก่อน
        }
    }
}
