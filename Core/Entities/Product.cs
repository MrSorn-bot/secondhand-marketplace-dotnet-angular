using Core.Entities.Enum;

namespace Core.Entities;

public class Product : BaseEntity
{

    public int ShopId { get; set; }

    public int CategoryId { get; set; }

    public string Name { get; set; }

    public string? Description { get; set; }

    public decimal Price { get; set; }

    public string Condition { get; set; }
    
    public bool ExchangeAvailable { get; set; }

   // public string Status { get; set; } = "Active";
    public ProductStatus Status { get; set; } = ProductStatus.Active;

    public int Quantity { get; set; }

    public string? ImageUrl { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.Now;

    public Shop Shop { get; set; }

    public Category Category { get; set; }

}
