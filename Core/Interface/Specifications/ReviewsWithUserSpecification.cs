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
        // ใช้สำหรับดึงรีวิวทั้งหมดของสินค้านั้นๆ (เรียงจากใหม่สุดไปเก่าสุด)
        public ReviewsWithUserSpecification(int productId) : base(x => x.ProductId == productId)
        {
            AddInclude(x => x.User);
            AddOrderByDescending(x => x.CreatedAt);
            AddInclude(x => x.Product);
        }
    }
}
