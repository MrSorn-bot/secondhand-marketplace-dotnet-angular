using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
namespace Core.Utility
{
    // ⭐️ ใส่คำว่า static ด้วย เพื่อให้เรียกใช้ SD.ImgPath ได้เลยโดยไม่ต้อง new class
    public static class SD
    {
        // ⭐️ เปลี่ยนจาก menuitem เป็นโฟลเดอร์เก็บสินค้าของคุณ
        public const string ImgPath = @"\images\products";

     
    }
}