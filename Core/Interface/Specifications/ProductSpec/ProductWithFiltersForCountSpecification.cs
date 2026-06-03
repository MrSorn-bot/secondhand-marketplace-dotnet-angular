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
// แทรกเข้าไปใน base(x => ...)
// ⭐️ สังเกตว่าไม่มีเครื่องหมาย ! หน้า string.IsNullOrEmpty แล้วนะครับ
(string.IsNullOrEmpty(productParams.Province) || x.Shop.ShopAddress.Province.Contains(productParams.Province)) &&
          // ⭐️ ก๊อปปี้เงื่อนไขจากข้างบนมาใส่ให้ครบ
          (!productParams.MinPrice.HasValue || x.Price >= productParams.MinPrice) &&
          (!productParams.MaxPrice.HasValue || x.Price <= productParams.MaxPrice) &&
          (string.IsNullOrEmpty(productParams.UsageDuration) || x.UsageDuration == productParams.UsageDuration) &&
          (!productParams.IsExchangeable || x.ExchangeAvailable == true) &&
          (!productParams.HasWarranty || x.HasWarranty == true) &&
          (!productParams.HasBox || x.IsAccessoriesComplete == true) &&

          (productParams.ShopId.HasValue ? x.Status != ProductStatus.Inactive : x.Status == ProductStatus.Active)
      )
    {
    }
}