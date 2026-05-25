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
     .ForMember(d => d.ShopName, o => o.MapFrom(s => s.Shop.ShopName))
     .ForMember(d => d.CategoryName, o => o.MapFrom(s => s.Category.CategoryName));

        // 2. ตั้งค่าการแปลงจาก DTO -> Entity (ขาเข้า)
        CreateMap<ProductCreateDto, Product>();

        CreateMap<Category, CategoryDto>();
        CreateMap<CategoryCreateDto, Category>();

        // 3. ตั้งค่าการแปลงสำหรับระบบตะกร้าสินค้า
        CreateMap<Cart, CartDto>();

        CreateMap<CartItem, CartItemDto>()
       .ForMember(d => d.ProductName, o => o.MapFrom(s => s.Product.Name))
       .ForMember(d => d.Price, o => o.MapFrom(s => s.Product.Price))
       .ForMember(d => d.Condition, o => o.MapFrom(s => s.Product.Condition))
       // ⭐️ เพิ่มบรรทัดนี้ เพื่อดึงสต๊อกจริงจากตาราง Product ส่งไปให้ Angular
       .ForMember(d => d.QuantityInStock, o => o.MapFrom(s => s.Product.Quantity))
       .ForMember(d => d.ImageUrl, o => o.MapFrom(s =>
           string.IsNullOrEmpty(s.Product.ImageUrl) ? "" : s.Product.ImageUrl.Split(',', StringSplitOptions.None)[0]));
        // 4. แปลง Order -> OrderDto
        CreateMap<OrderShippingAddress, OrderShippingAddressDto>().ReverseMap();

        // อัปเดต Order -> OrderDto ให้ดึงจาก ShippingAddress ใหม่
        CreateMap<Order, OrderDto>()
            .ForMember(d => d.ShopName, o => o.MapFrom(s => s.Shop.ShopName))
            .ForMember(d => d.Status, o => o.MapFrom(s => s.Status.ToString()))
            .ForMember(d => d.ShippingAddress, o => o.MapFrom(s => s.ShippingAddress));

        // 5. แปลง OrderItem -> OrderItemDto
        // ปรับแก้ข้อ 5 ใน MappingProfiles
        CreateMap<OrderItem, OrderItemDto>()
            .ForMember(d => d.ProductName, o => o.MapFrom(s => s.ProductName)) // ดึงจาก Snapshot
            .ForMember(d => d.ProductImageUrl, o => o.MapFrom(s => s.ProductImageUrl)); // ดึงจาก Snapshot

        // ⭐️ 6. เพิ่มตรงนี้เลยครับ! ตั้งค่าการแปลงสำหรับที่อยู่ (แปลงไป-กลับได้ด้วย ReverseMap)
        CreateMap<Address, AddressDto>().ReverseMap();
    }
}