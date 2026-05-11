using Core.Entities; // เปลี่ยน Namespace ให้ตรงกับคลาสของคุณ
using Core.Entities.Communication;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Config;

public class ExchangeRequestConfiguration : IEntityTypeConfiguration<ExchangeRequest>
{
    public void Configure(EntityTypeBuilder<ExchangeRequest> builder)
    {
        // 1. ปิด Cascade Delete ของสินค้าที่นำไปเสนอแลก (OfferedProduct)
        builder.HasOne(x => x.OfferedProduct)
               .WithMany()
               .HasForeignKey(x => x.OfferedProductId)
               .OnDelete(DeleteBehavior.Restrict);

        // 2. ปิด Cascade Delete ของสินค้าที่เป็นเจ้าของ/สินค้าที่ถูกขอแลก (OwnerProduct)
        builder.HasOne(x => x.OwnerProduct)
               .WithMany()
               .HasForeignKey(x => x.OwnerProductId)
               .OnDelete(DeleteBehavior.Restrict);

        // 3. ปิด Cascade Delete ของ User ที่เป็นคนส่งคำขอแลก (Requester)
        builder.HasOne(x => x.Requester)
               .WithMany()
               .HasForeignKey(x => x.RequesterId)
               .OnDelete(DeleteBehavior.Restrict);
    }
}