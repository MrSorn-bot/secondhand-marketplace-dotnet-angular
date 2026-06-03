using Core.Entities;

namespace Core.Specifications
{
    public class ConditionGradeListSpecification : BaseSpecification<Product, int> // ⭐️ เปลี่ยนจาก string เป็น int
    {
        public ConditionGradeListSpecification()
        {
            AddSelect(x => x.ConditionGrade);

            // คัดให้เหลือแค่ตัวเลขเกรดที่ไม่ซ้ำกันเอาไปทำตัวกรอง (เช่น 100, 95, 90)
            ApplyDistinct();
        }
    }
}