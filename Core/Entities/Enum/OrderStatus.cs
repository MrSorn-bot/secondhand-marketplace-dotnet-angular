using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities.Enum
{
    public enum OrderStatus
    {
        // กลุ่มรอดำเนินการ / ชำระเงิน
        Pending,             // รอชำระเงิน
        PaymentFailed,       // ชำระเงินไม่สำเร็จ
        PaymentReceived,     // ชำระเงินเรียบร้อย (รอแพ็คของ)

        // กลุ่มจัดส่ง
        Processing,          // กำลังจัดเตรียมสินค้า
        Shipped,             // จัดส่งให้บริษัทขนส่งแล้ว
        Completed,           // ลูกค้าได้รับของ/คำสั่งซื้อเสร็จสมบูรณ์

        // กลุ่มยกเลิก / คืนเงิน
        Cancelled,           // ยกเลิกคำสั่งซื้อ
        Refunded             // คืนเงินเรียบร้อย
    }
}
