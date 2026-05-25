using Core.Entities.Enum;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

public class OrderConfiguration : IEntityTypeConfiguration<Order>
{
    public void Configure(EntityTypeBuilder<Order> builder)
    {
        // ⭐️ แก้ไขตรงนี้: เอาคอมเมนต์ออกเพื่อให้ EF Core รู้ว่า ShippingAddress เป็นส่วนหนึ่งของ Order
        builder.OwnsOne(x => x.ShippingAddress, sa =>
        {
            sa.WithOwner(); // บอกว่าข้อมูลนี้เป็นของ Order โดยไม่ต้องมี ID แยก
        });

        builder.Property(x => x.Status).HasConversion(
            o => o.ToString(),
            o => (OrderStatus)Enum.Parse(typeof(OrderStatus), o)
        );

        builder.Property(x => x.TotalAmount).HasColumnType("decimal(18,2)");

        // ตั้งค่าความสัมพันธ์อื่นๆ
        builder.HasMany(x => x.OrderItems)
               .WithOne(o => o.Order)
               .HasForeignKey(o => o.OrderId)
               .OnDelete(DeleteBehavior.Cascade);

        builder.Property(x => x.CreatedAt).HasConversion(
            x => x.ToUniversalTime(),
            x => DateTime.SpecifyKind(x, DateTimeKind.Utc)
        );

        builder.HasOne(x => x.Shop)
               .WithMany()
               .HasForeignKey(x => x.ShopId)
               .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(x => x.Buyer)
               .WithMany()
               .HasForeignKey(x => x.BuyerId)
               .OnDelete(DeleteBehavior.Restrict);
    }
}