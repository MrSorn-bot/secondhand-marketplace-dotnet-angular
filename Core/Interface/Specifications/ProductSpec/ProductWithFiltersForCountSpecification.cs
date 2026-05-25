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
          x.Status == ProductStatus.Active // 👈 เพิ่มบรรทัดนี้เข้าไปครับ
      )
    {
    }
}