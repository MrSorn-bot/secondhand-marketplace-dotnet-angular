using Core.Entities;

namespace Core.Specifications;

public class ConditionListSpecification : BaseSpecification<Product, string>
{
    public ConditionListSpecification()
    {
        AddSelect(x => x.Condition); // ดึงเฉพาะคอลัมน์ Condition
        ApplyDistinct(); // คัดให้เหลือแค่มือ 1 กับ มือ 2 (ไม่เอาซ้ำ)
    }
}