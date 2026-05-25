using Core.Entities;
using Core.Entities.Enum;
using Core.Interface.Specifications.ProductSpec;

namespace Core.Specifications;

public class ProductWithCategoryAndShopSpecification : BaseSpecification<Product>
{
    // คอนสตรักเตอร์ 1: สำหรับหน้าแสดงรายการสินค้า (ดึงหลายชิ้น + ค้นหา + แบ่งหน้า)
   public ProductWithCategoryAndShopSpecification(ProductSpecParams productParams)
        : base(x =>
            (string.IsNullOrEmpty(productParams.Search) || x.Name.ToLower().Contains(productParams.Search)) &&
            (!productParams.CategoryId.HasValue || x.CategoryId == productParams.CategoryId) &&
            (!productParams.ShopId.HasValue || x.ShopId == productParams.ShopId) &&
            x.Status == ProductStatus.Active // 👈 เพิ่มบรรทัดนี้ครับ
        )
    {
        // สั่งให้จอยตาราง (Include) Category และ Shop มาด้วย
        AddInclude(x => x.Category);
        AddInclude(x => x.Shop);

        // เรียงลำดับตัวอักษรเป็นค่าเริ่มต้น
        AddOrderBy(x => x.Name);

        // ระบบแบ่งหน้า (Pagination)
        ApplyPaging(productParams.PageSize * (productParams.PageIndex - 1), productParams.PageSize);

        // ระบบเรียงลำดับตามที่ผู้ใช้เลือก (เช่น เรียงตามราคา)
        if (!string.IsNullOrEmpty(productParams.Sort))
        {
            switch (productParams.Sort)
            {
                case "priceAsc": // ราคาต่ำไปสูง
                    AddOrderBy(p => p.Price);
                    break;
                case "priceDesc": // ราคาสูงไปต่ำ
                    AddOrderByDescending(p => p.Price);
                    break;
                default:
                    AddOrderBy(n => n.Name);
                    break;
            }
        }
    }

    // คอนสตรักเตอร์ 2: สำหรับหน้าดูรายละเอียดสินค้า (ดึงชิ้นเดียวจาก Id)
    public ProductWithCategoryAndShopSpecification(int id)
          : base(x => x.Id == id && x.Status == ProductStatus.Active) // 👈 เพิ่มเงื่อนไขสถานะ
    {
        AddInclude(x => x.Category);
        AddInclude(x => x.Shop);
    }
}