using Core.Entities;
using Core.Entities.Enum;
using Core.Interface.Specifications.ProductSpec;

namespace Core.Specifications;

public class ProductWithCategoryAndShopSpecification : BaseSpecification<Product>
{
    // คอนสตรักเตอร์ 1: สำหรับหน้าแสดงรายการสินค้า (ดึงหลายชิ้น)
    public ProductWithCategoryAndShopSpecification(ProductSpecParams productParams)
        : base(x =>
            (string.IsNullOrEmpty(productParams.Search) || x.Name.ToLower().Contains(productParams.Search)) &&
            (!productParams.CategoryId.HasValue || x.CategoryId == productParams.CategoryId) &&
            (!productParams.ShopId.HasValue || x.ShopId == productParams.ShopId) &&

            // ⭐️ แก้ไขบรรทัดนี้: 
            // ถ้ามี ShopId (ดูหน้าร้าน/คนขายจัดการ) -> โชว์ทุกอย่างที่ไม่ใช่ Inactive
            // ถ้าไม่มี ShopId (ดูหน้ารวม) -> โชว์เฉพาะ Active เท่านั้น
            (productParams.ShopId.HasValue ? x.Status != ProductStatus.Inactive : x.Status == ProductStatus.Active)
        )
    {
        AddInclude(x => x.Category);
        AddInclude(x => x.Shop);

        AddInclude("Shop.ShopAddress");
        AddInclude("Shop.Reviews");
        AddInclude("Shop.Reviews.User");

        AddOrderBy(x => x.Name);
        ApplyPaging(productParams.PageSize * (productParams.PageIndex - 1), productParams.PageSize);

        if (!string.IsNullOrEmpty(productParams.Sort))
        {
            switch (productParams.Sort)
            {
                case "priceAsc":
                    AddOrderBy(p => p.Price);
                    break;
                case "priceDesc":
                    AddOrderByDescending(p => p.Price);
                    break;
                default:
                    AddOrderBy(n => n.Name);
                    break;
            }
        }
    }

    // คอนสตรักเตอร์ 2: สำหรับหน้าดูรายละเอียดสินค้า (ดึงชิ้นเดียว)
    public ProductWithCategoryAndShopSpecification(int id)
          : base(x => x.Id == id) // ⭐️ ค้นหาด้วย ID ไม่ต้องดักสถานะ ปล่อยไว้แบบนี้ดีแล้วครับ
    {
        AddInclude(x => x.Category);
        AddInclude(x => x.Shop);

        AddInclude("Shop.ShopAddress");
        AddInclude("Shop.Reviews");
        AddInclude("Shop.Reviews.User");
    }
}