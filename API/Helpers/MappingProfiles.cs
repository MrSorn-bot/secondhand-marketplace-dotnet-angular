using API.DTOs;
using API.DTOs.CreateDtos;
using AutoMapper;
using Core.Entities;

namespace API.Helpers;

public class MappingProfiles : Profile
{
    public MappingProfiles()
    {
        // 1. ตั้งค่าการแปลงจาก Entity -> DTO (ขาออก)
        CreateMap<Product, ProductToReturnDto>()
            // ดึงชื่อร้านค้า (สมมติว่าในตาราง Shop ของคุณใช้ตัวแปร ShopName)
            .ForMember(d => d.ShopName, o => o.MapFrom(s => s.Shop.ShopName))
            // ดึงชื่อหมวดหมู่ (สมมติว่าในตาราง Category ของคุณใช้ตัวแปร Name)
            .ForMember(d => d.CategoryName, o => o.MapFrom(s => s.Category.CategoryName));

        // 2. ตั้งค่าการแปลงจาก DTO -> Entity (ขาเข้า)
        CreateMap<ProductCreateDto, Product>();

        // เพิ่มเข้าไปต่อท้ายของเดิมเลยครับ
        CreateMap<Category, CategoryDto>();
        CreateMap<CategoryCreateDto, Category>();
    }
}