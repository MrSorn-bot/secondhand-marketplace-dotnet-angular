using Core.Entities.Communication;
using Core.Specifications;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interface.Specifications
{
    public class ReviewsWithUserSpecification : BaseSpecification<Review>
    {
        // ⭐️ เพิ่ม parameter "type" เพื่อแยกการค้นหา
        public ReviewsWithUserSpecification(int id, string type)
            : base(x =>
                (type == "product" && x.ProductId == id) ||
                (type == "shop" && x.ShopId == id && x.ProductId == null)
            )
        {
            AddInclude(x => x.User);
            AddInclude(x => x.Product); // โหลด Product เผื่อไว้ (ถ้ารีวิวร้านค้า ค่านี้จะเป็น null อัตโนมัติ)
            AddOrderByDescending(x => x.CreatedAt);
        }
    }
}