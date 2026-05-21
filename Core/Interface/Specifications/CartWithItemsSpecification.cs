using Core.Entities;
using Core.Specifications;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interface.Specifications
{
    public class CartWithItemsSpecification : BaseSpecification<Cart>
    {
        // กรองหาตะกร้าของ User คนที่ล็อกอินอยู่
        public CartWithItemsSpecification(string userId) : base(c => c.UserId == userId)
        {
            // ดึง CartItem ที่อยู่ในตะกร้ามาด้วย
            AddInclude(c => c.CartItems);

            // ดึงข้อมูล Product ที่ผูกกับ CartItem มาด้วย (เพื่อเอาชื่อ, ราคา, รูปภาพ ไปโชว์หน้าเว็บ)
            // *หมายเหตุ: หาก BaseSpecification ของคุณไม่รองรับ Nested Include ด้วย Lambda ให้ใช้แบบ String แทนครับ
            AddInclude("CartItems.Product");
        }
    }
}
