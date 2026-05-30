using Core.Entities;
using Core.Entities.Enum;
using Core.Interface.Specifications.ProductSpec;

namespace Core.Specifications;

public class ProductWithFiltersForCountSpecification : BaseSpecification<Product>
{
    public ProductWithFiltersForCountSpecification(ProductSpecParams productParams)
      : base(x =>
          (string.IsNullOrEmpty(productParams.Search) || x.Name.ToLower().Contains(productParams.Search)) &&
          (!productParams.CategoryId.HasValue || x.CategoryId == productParams.CategoryId) &&
          (!productParams.ShopId.HasValue || x.ShopId == productParams.ShopId) &&

          // ⭐️ แก้ไขบรรทัดนี้ให้ตรงกันกับไฟล์ Specification หลักครับ
          (productParams.ShopId.HasValue ? x.Status != ProductStatus.Inactive : x.Status == ProductStatus.Active)
      )
    {
    }
}