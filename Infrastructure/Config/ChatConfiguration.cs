using Core.Entities; // เปลี่ยน Namespace ให้ตรงกับคลาส Chat ของคุณ
using Core.Entities.Communication;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Config;

public class ChatConfiguration : IEntityTypeConfiguration<Chat>
{
    public void Configure(EntityTypeBuilder<Chat> builder)
    {
        // 1. ตั้งค่า Foreign Key ของ User1 และปิด Cascade Delete
        builder.HasOne(x => x.User1)
               .WithMany() // หรือ .WithMany(x => x.Chats) ถ้าคุณมี Collection ใน User
               .HasForeignKey(x => x.User1Id)
               .OnDelete(DeleteBehavior.Restrict); // 👈 ปิด Cascade

        // 2. ตั้งค่า Foreign Key ของ User2 และปิด Cascade Delete
        builder.HasOne(x => x.User2)
               .WithMany()
               .HasForeignKey(x => x.User2Id)
               .OnDelete(DeleteBehavior.Restrict); // 👈 ปิด Cascade
    }
}