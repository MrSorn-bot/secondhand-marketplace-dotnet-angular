using Core.Entities; // เปลี่ยน Namespace ให้ตรงกับคลาส Report ของคุณ
using Core.Entities.Communication;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Config;

public class ReportConfiguration : IEntityTypeConfiguration<Report> // สมมติว่าคลาสชื่อ Report
{
    public void Configure(EntityTypeBuilder<Report> builder)
    {
        // 👇 1. ปิดการลบอัตโนมัติเมื่อ Product ถูกลบ
        builder.HasOne(x => x.Product) // เปลี่ยนชื่อตัวแปรให้ตรงกับในคลาสของคุณ (ถ้ามี)
               .WithMany()
               .HasForeignKey(x => x.ProductId)
               .OnDelete(DeleteBehavior.Restrict); // 👈 หัวใจสำคัญ

        // 👇 2. (เผื่อไว้) ถ้ามีการเก็บว่า "ใคร" เป็นคนรีพอร์ต ก็ควรปิดด้วยครับ
        
        builder.HasOne(x => x.Reporter) // เปลี่ยนชื่อให้ตรงกับ User ที่เป็นคนรีพอร์ต
               .WithMany()
               .HasForeignKey(x => x.ReporterId)
               .OnDelete(DeleteBehavior.Restrict);
        
    }
}