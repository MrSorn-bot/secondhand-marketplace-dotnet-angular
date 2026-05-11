using Core.Entities; // เปลี่ยน Namespace ให้ตรงกับคลาส CartItem ของคุณ
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Config;

public class CartItemConfiguration : IEntityTypeConfiguration<CartItem>
{
    public void Configure(EntityTypeBuilder<CartItem> builder)
    {
        // 👇 ปิด Cascade Delete ระหว่าง CartItem กับ Product 👇
        builder.HasOne(x => x.Product)
               .WithMany() // ถ้าในคลาส Product มี ICollection<CartItem> ให้ใส่ .WithMany(x => x.CartItems)
               .HasForeignKey(x => x.ProductId)
               .OnDelete(DeleteBehavior.Restrict); // 👈 สำคัญที่สุดคือบรรทัดนี้ครับ

        // 💡 (แถม) ส่วนฝั่งตะกร้า (Cart) เราสามารถให้มันลบแบบ Cascade ได้ปกตินะครับ 
        // เพราะถ้า User เคลียร์ตะกร้า ของข้างในก็ควรหายไปทั้งหมด
         builder.HasOne(x => x.Cart)
               .WithMany(x => x.CartItems)
               .HasForeignKey(x => x.CartId)
               .OnDelete(DeleteBehavior.Cascade); 
        
    }
}