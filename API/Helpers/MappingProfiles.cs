using API.DTOs;
using API.DTOs.CreateDtos;
using AutoMapper;
using Core.Entities;
using Core.Entities.OrderAggregate;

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


        // ⭐️ 3. ตั้งค่าการแปลงสำหรับระบบตะกร้าสินค้า
        CreateMap<Cart, CartDto>();

        CreateMap<CartItem, CartItemDto>()
            // ดึงข้อมูลต่างๆ จากตาราง Product มาใส่ใน CartItemDto
            .ForMember(d => d.ProductName, o => o.MapFrom(s => s.Product.Name))
            .ForMember(d => d.Price, o => o.MapFrom(s => s.Product.Price))
            .ForMember(d => d.Condition, o => o.MapFrom(s => s.Product.Condition))
            // จัดการหั่นคอมม่าของรูปภาพ เอาเฉพาะรูปแรกมาโชว์
            .ForMember(d => d.ImageUrl, o => o.MapFrom(s =>
                string.IsNullOrEmpty(s.Product.ImageUrl) ? "" : s.Product.ImageUrl.Split(',', StringSplitOptions.None)[0]));

        // 1. แปลง Order -> OrderDto
        CreateMap<Order, OrderDto>()
            .ForMember(d => d.ShopName, o => o.MapFrom(s => s.Shop.ShopName))
            .ForMember(d => d.Status, o => o.MapFrom(s => s.Status.ToString()));

        // 2. แปลง OrderItem -> OrderItemDto
        CreateMap<OrderItem, OrderItemDto>()
            .ForMember(d => d.ProductName, o => o.MapFrom(s => s.Product.Name))
            // ป้องกัน Error กรณีไม่มีรูปภาพ และดึงเฉพาะรูปแรกมาโชว์
            .ForMember(d => d.ProductImageUrl, o => o.MapFrom(s =>
                string.IsNullOrEmpty(s.Product.ImageUrl) ? "" : s.Product.ImageUrl.Split(',', StringSplitOptions.None)[0]));
    }
}