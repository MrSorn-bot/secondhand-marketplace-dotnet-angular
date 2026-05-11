using Core.Entities.Enum;
using Core.Entities.OrderAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Config;

public class OrderConfiguration : IEntityTypeConfiguration<Order>
{
    public void Configure(EntityTypeBuilder<Order> builder)
    {
        //builder.OwnsOne(x => x.ShippingAddress, o => o.WithOwner());
        //builder.OwnsOne(x => x.PaymentSummary, o => o.WithOwner());
        builder.Property(x => x.Status).HasConversion(
            o => o.ToString(),
            o => (OrderStatus)Enum.Parse(typeof(OrderStatus), o)
        );
        builder.Property(x => x.TotalAmount).HasColumnType("decimal(18,2)");
        builder.HasMany(x => x.OrderItems)
        .WithOne(o => o.Order)          // 👈 บอกว่าฝั่ง OrderItem ชี้กลับมาหา Order ด้วยตัวแปรชื่อ Order
        .HasForeignKey(o => o.OrderId)  // 👈 บอกว่าใช้ OrderId เป็นตัวเชื่อม (Foreign Key)
        .OnDelete(DeleteBehavior.Cascade);
        builder.Property(x => x.CreatedAt).HasConversion(
            x => x.ToUniversalTime(),
            x => DateTime.SpecifyKind(x, DateTimeKind.Utc)
        );

        // 👇 เพิ่มการตั้งค่าของ Shop เข้าไป เพื่อปิด Cascade Delete 👇
        builder.HasOne(x => x.Shop)
               .WithMany() // ถ้าในคลาส Shop มี ICollection<Order> ให้ใส่ .WithMany(x => x.Orders)
               .HasForeignKey(x => x.ShopId)
               .OnDelete(DeleteBehavior.Restrict); // 👈 หัวใจสำคัญคือบรรทัดนี้ครับ ปิดการลบอัตโนมัติ

        // 👇 อันนี้ของเดิมที่คุณแก้ไปแล้ว ปล่อยไว้เหมือนเดิมครับ 👇
        builder.HasMany(x => x.OrderItems)
               .WithOne(o => o.Order)
               .HasForeignKey(o => o.OrderId)
               .OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(x => x.Buyer)
       .WithMany()
       .HasForeignKey(x => x.BuyerId)
       .OnDelete(DeleteBehavior.Restrict);
    }
}
 