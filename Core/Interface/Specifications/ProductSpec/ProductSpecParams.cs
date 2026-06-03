namespace Core.Interface.Specifications.ProductSpec;

public class ProductSpecParams
{
    private const int MaxPageSize = 50;
    public int PageIndex { get; set; } = 1;

    private int _pageSize = 20;
    public int PageSize
    {
        get => _pageSize;
        set => _pageSize = value > MaxPageSize ? MaxPageSize : value;
    }

    public int? CategoryId { get; set; }
    public int? ShopId { get; set; }
    public string? Sort { get; set; }

    // ⭐️ ตัวกรองขั้นสูง
    public decimal? MinPrice { get; set; }
    public decimal? MaxPrice { get; set; }
    public string? UsageDuration { get; set; }
    public bool IsExchangeable { get; set; }
    public bool HasWarranty { get; set; }
    public bool HasBox { get; set; }
    public string? Province { get; set; }

    // ⭐️ จับ Search มาไว้รวมกันไม่ให้ปีกกาขาด
    private string? _search;
    public string? Search
    {
        get => _search;
        set => _search = value?.ToLower();
    }
}