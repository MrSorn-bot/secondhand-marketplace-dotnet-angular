using API.DTOs; // อย่าลืม using DTO ถ้ายังไม่มี
using AutoMapper;
using Core.Entities;
using Core.Interface.Specifications;
using Core.Interfaces;
using Core.Specifications;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    // ⭐️ เพิ่ม IMapper mapper เข้ามาใน Primary Constructor
    public class CartController(IUnitOfWork unit, IMapper mapper) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<CartDto>> GetCart()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var spec = new CartWithItemsSpecification(userId);
            var cart = await unit.Repository<Cart>().GetEntityWithSpec(spec);

            if (cart == null) return Ok(new CartDto { UserId = userId });

            // ⭐️ ใช้ AutoMapper แปลงร่าง
            return Ok(mapper.Map<CartDto>(cart));
        }

        [HttpPost("add")]
        public async Task<ActionResult<CartDto>> AddToCart(int productId, int quantity = 1)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var spec = new CartWithItemsSpecification(userId);
            var cart = await unit.Repository<Cart>().GetEntityWithSpec(spec);

            if (cart == null)
            {
                cart = new Cart { UserId = userId, CartItems = new List<CartItem>() };
                unit.Repository<Cart>().Add(cart);
            }

            var existingItem = cart.CartItems?.FirstOrDefault(ci => ci.ProductId == productId);

            if (existingItem != null)
            {
                existingItem.Quantity += quantity;
            }
            else
            {
                cart.CartItems ??= new List<CartItem>();
                cart.CartItems.Add(new CartItem { ProductId = productId, Quantity = quantity });
            }

            if (cart.Id != 0) unit.Repository<Cart>().Update(cart);

            var result = await unit.Complete();
            if (!result) return BadRequest("เกิดข้อผิดพลาด ไม่สามารถเพิ่มสินค้าลงตะกร้าได้");

            var updatedCart = await unit.Repository<Cart>().GetEntityWithSpec(spec);

            // ⭐️ ใช้ AutoMapper แปลงร่าง
            return Ok(mapper.Map<CartDto>(updatedCart!));
        }

        [HttpDelete("remove/{productId}")]
        public async Task<ActionResult<CartDto>> RemoveFromCart(int productId)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var spec = new CartWithItemsSpecification(userId);
            var cart = await unit.Repository<Cart>().GetEntityWithSpec(spec);

            if (cart == null) return NotFound("ไม่พบตะกร้าสินค้า");

            var itemToRemove = cart.CartItems?.FirstOrDefault(ci => ci.ProductId == productId);

            if (itemToRemove != null)
            {
                cart.CartItems!.Remove(itemToRemove);
                unit.Repository<CartItem>().Remove(itemToRemove);
                await unit.Complete();
            }

            var updatedCart = await unit.Repository<Cart>().GetEntityWithSpec(spec);

            return Ok(mapper.Map<CartDto>(updatedCart!));
        }

    }
}