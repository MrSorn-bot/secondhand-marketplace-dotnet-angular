using Core.Entities; // เปลี่ยน Namespace ให้ตรงกับคลาส Review ของคุณ
using Core.Entities.Communication;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Config;

public class ReviewConfiguration : IEntityTypeConfiguration<Review> // สมมติว่าคลาสชื่อ Review
{
    public void Configure(EntityTypeBuilder<Review> builder)
    {
        // 👇 1. ปิดการลบอัตโนมัติเมื่อ Product ถูกลบ
        builder.HasOne(x => x.Product)
               .WithMany() // หรือ .WithMany(x => x.Reviews) ถ้าใน Product มี Collection ของรีวิว
               .HasForeignKey(x => x.ProductId)
               .OnDelete(DeleteBehavior.Restrict); // 👈 ปิด Cascade

        // 👇 2. (เผื่อไว้) ปิดการลบอัตโนมัติเมื่อ User ถูกลบ
        builder.HasOne(x => x.User) // หรือ Reviewer
               .WithMany()
               .HasForeignKey(x => x.UserId) // หรือ ReviewerId
               .OnDelete(DeleteBehavior.Restrict);
        
    }
}