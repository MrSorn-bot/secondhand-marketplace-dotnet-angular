using API.DTOs;
using AutoMapper;
using Core.Entities.Enum;
using Core.Interface.Specifications;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

[Authorize]
[Route("api/[controller]")]
[ApiController]
public class CartController(IUnitOfWork unit, IMapper mapper) : ControllerBase
{
    // เมธอดส่วนตัวสำหรับล้างตะกร้าที่เก่าเกิน 1 เดือน (ใช้เรียกซ้ำได้)
    private async Task CleanOldCartsAsync()
    {
        var oneMonthAgo = DateTime.Now.AddMonths(-1);

        var allCarts = await unit.Repository<Cart>().ListAllAsync();
        var oldCarts = allCarts.Where(c => c.UpdatedAt < oneMonthAgo).ToList();

        if (oldCarts.Any())
        {
            unit.Repository<Cart>().RemoveRange(oldCarts);
            await unit.Complete();
        }
    }

    [HttpGet]
    public async Task<ActionResult<CartDto>> GetCart()
    {
        // ⭐️ ล้างขยะก่อนทุกครั้งที่มีการดึงตะกร้า
        await CleanOldCartsAsync();

        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var spec = new CartWithItemsSpecification(userId!);
        var cart = await unit.Repository<Cart>().GetEntityWithSpec(spec);

        if (cart == null) return Ok(new CartDto { UserId = userId! });

        return Ok(mapper.Map<CartDto>(cart));
    }

    [HttpPost("add")]
    public async Task<ActionResult<CartDto>> AddToCart(int productId, int quantity = 1)
    {
        var product = await unit.Repository<Product>().GetByIdAsync(productId);
        if (product == null || product.Status != ProductStatus.Active || product.Quantity < quantity)
        {
            return BadRequest("ขออภัย สินค้านี้หมดสต๊อกหรือถูกขายไปแล้วครับ");
        }

        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var spec = new CartWithItemsSpecification(userId!);
        var cart = await unit.Repository<Cart>().GetEntityWithSpec(spec);

        if (cart == null)
        {
            cart = new Cart { UserId = userId!, CartItems = new List<CartItem>() };
            unit.Repository<Cart>().Add(cart);
        }

        cart.UpdatedAt = DateTime.Now;

        var existingItem = cart.CartItems?.FirstOrDefault(ci => ci.ProductId == productId);

        if (existingItem != null)
        {
            // ⭐️ หัวใจสำคัญ: เช็คว่า "ของเดิมในตะกร้า + ของใหม่ที่เพิ่งกด" เกินสต๊อกหรือไม่
            if (existingItem.Quantity + quantity > product.Quantity)
            {
                // ถ้าเกิน ให้ปรับเป็นค่าสต๊อกสูงสุดแทน และส่ง Error บอกหน้าเว็บ
                existingItem.Quantity = product.Quantity;
                return BadRequest($"เพิ่มลงตะกร้าไม่ได้ครับ! สินค้านี้มีสต๊อกสูงสุดแค่ {product.Quantity} ชิ้น");
            }
            else
            {
                existingItem.Quantity += quantity;
            }
        }
        else
        {
            cart.CartItems ??= new List<CartItem>();
            cart.CartItems.Add(new CartItem { ProductId = productId, Quantity = quantity });
        }

        if (cart.Id != 0) unit.Repository<Cart>().Update(cart);

        if (!await unit.Complete()) return BadRequest("ไม่สามารถเพิ่มสินค้าลงตะกร้าได้");

        var updatedCart = await unit.Repository<Cart>().GetEntityWithSpec(spec);
        return Ok(mapper.Map<CartDto>(updatedCart!));
    }

    [HttpDelete("remove/{productId}")]
    public async Task<ActionResult<CartDto>> RemoveItemFromCart(int productId)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var spec = new CartWithItemsSpecification(userId!);
        var cart = await unit.Repository<Cart>().GetEntityWithSpec(spec);

        if (cart == null) return NotFound("ไม่พบตะกร้า");

        var item = cart.CartItems?.FirstOrDefault(ci => ci.ProductId == productId);

        if (item == null) return NotFound("ไม่พบสินค้านี้ในตะกร้า");

        cart.CartItems!.Remove(item);
        cart.UpdatedAt = DateTime.Now;

        if (cart.CartItems.Count == 0)
        {
            unit.Repository<Cart>().Remove(cart);
        }
        else
        {
            unit.Repository<Cart>().Update(cart);
        }

        if (await unit.Complete())
        {
            var updatedCart = await unit.Repository<Cart>().GetEntityWithSpec(spec);
            return Ok(mapper.Map<CartDto>(updatedCart));
        }

        return BadRequest("ไม่สามารถลบสินค้าได้");
    }
    [HttpDelete("clear-cart")]
    public async Task<ActionResult> ClearCart()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var spec = new CartWithItemsSpecification(userId!);
        var cart = await unit.Repository<Cart>().GetEntityWithSpec(spec);

        if (cart != null)
        {
            unit.Repository<Cart>().Remove(cart);
            await unit.Complete();
        }
        return Ok(new { Message = "ตะกร้าถูกล้างเรียบร้อย" });
    }
}