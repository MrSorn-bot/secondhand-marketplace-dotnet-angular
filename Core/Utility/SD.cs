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
        // แยกหมวดหมู่รูป
        public const string ProductImgPath = @"\images\products";
        public const string ShopLogoPath = @"\images\shops";
        public const string PaymentSlipPath = @"\images\slips";
        public const string ReviewImgPath = @"\images\reviews";
        public const string ChatImgPath = @"\images\chats";


    }
}