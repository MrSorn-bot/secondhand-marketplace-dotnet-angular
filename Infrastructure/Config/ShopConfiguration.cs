using Core.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Config;

public class ShopConfiguration : IEntityTypeConfiguration<Shop>
{
    public void Configure(EntityTypeBuilder<Shop> builder)
    {
        // ตัดวงจร Cascade Delete ระหว่าง Shop กับ Address
        // เพื่อป้องกันปัญหา Multiple Cascade Paths
        builder.HasOne(s => s.ShopAddress)
            .WithMany()
            .HasForeignKey(s => s.ShopAddressId)
            .OnDelete(DeleteBehavior.NoAction);

        // คุณสามารถเพิ่มการตั้งค่าอื่นๆ ของ Shop ไว้ในนี้ได้ในอนาคต
        // เช่น:
        // builder.Property(s => s.ShopName).IsRequired().HasMaxLength(100);
    }
}