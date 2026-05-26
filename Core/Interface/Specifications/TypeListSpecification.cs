using Core.Entities;

namespace Core.Specifications
{
    // แนะนำให้เปลี่ยนชื่อ Class ให้ตรงกับความหมายใหม่ครับ
    public class ConditionGradeListSpecification : BaseSpecification<Product, string>
    {
        public ConditionGradeListSpecification()
        {
            // ⭐️ เปลี่ยนจาก Condition เป็น ConditionGrade
            AddSelect(x => x.ConditionGrade);

            // คัดให้เหลือแค่เกรดที่ไม่ซ้ำกันเอาไปทำตัวกรอง (เช่น "99%", "90%", "มีรอยขีดข่วน")
            ApplyDistinct();
        }
    }
}