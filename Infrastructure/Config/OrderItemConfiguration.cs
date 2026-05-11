using Core.Entities.OrderAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Config;

public class OrderItemConfig : IEntityTypeConfiguration<OrderItem>
{
    public void Configure(EntityTypeBuilder<OrderItem> builder)
    {
        // 1. ตั้งค่าทศนิยมของราคา (อันนี้ใช้เหมือนเดิมได้)
        builder.Property(x => x.Price).HasColumnType("decimal(18,2)");

        // 2. ตั้งค่าความสัมพันธ์ (Foreign Key) ไปหา Product
        builder.HasOne(x => x.Product)
               .WithMany() 
               .HasForeignKey(x => x.ProductId)
               // แนะนำให้ใช้ Restrict เพื่อป้องกันการลบสินค้า (Product) 
               // หากสินค้านั้นเคยถูกสั่งซื้อไปแล้ว (ป้องกันบิลพัง)
               .OnDelete(DeleteBehavior.Restrict); 
    }
}