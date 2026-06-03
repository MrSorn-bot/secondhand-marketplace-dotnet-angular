using Core.Entities;
using Core.Entities.Enum;
using Core.Interface.Specifications.ProductSpec;

namespace Core.Specifications;

public class ProductWithCategoryAndShopSpecification : BaseSpecification<Product>
{
    public ProductWithCategoryAndShopSpecification(ProductSpecParams productParams)
        : base(x =>
            (string.IsNullOrEmpty(productParams.Search) || x.Name.ToLower().Contains(productParams.Search)) &&
            (!productParams.CategoryId.HasValue || x.CategoryId == productParams.CategoryId) &&
            (!productParams.ShopId.HasValue || x.ShopId == productParams.ShopId) &&
        // แทรกเข้าไปใน base(x => ...)
        // ⭐️ สังเกตว่าไม่มีเครื่องหมาย ! หน้า string.IsNullOrEmpty แล้วนะครับ
(string.IsNullOrEmpty(productParams.Province) || x.Shop.ShopAddress.Province.Contains(productParams.Province)) &&
            // ⭐️ เพิ่มเงื่อนไขการกรองขั้นสูงตรงนี้
            (!productParams.MinPrice.HasValue || x.Price >= productParams.MinPrice) &&
            (!productParams.MaxPrice.HasValue || x.Price <= productParams.MaxPrice) &&
            (string.IsNullOrEmpty(productParams.UsageDuration) || x.UsageDuration == productParams.UsageDuration) &&

            // หมายเหตุ: เช็คชื่อ Property ของ Entity Product ให้ตรงด้วยนะครับ
            // สมมติว่าใน Product entity ใช้ชื่อ ExchangeAvailable และ IsAccessoriesComplete
            (!productParams.IsExchangeable || x.ExchangeAvailable == true) &&
            (!productParams.HasWarranty || x.HasWarranty == true) &&
            (!productParams.HasBox || x.IsAccessoriesComplete == true) &&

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

    public ProductWithCategoryAndShopSpecification(int id)
          : base(x => x.Id == id)
    {
        AddInclude(x => x.Category);
        AddInclude(x => x.Shop);

        AddInclude("Shop.ShopAddress");
        AddInclude("Shop.Reviews");
        AddInclude("Shop.Reviews.User");
    }
}