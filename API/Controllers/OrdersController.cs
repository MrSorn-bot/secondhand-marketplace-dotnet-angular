using API.DTOs;
using AutoMapper;
using Core.Entities;
using Core.Entities.Enum;
using Core.Entities.OrderAggregate;
using Core.Interface.Specifications;
using Core.Interfaces;
using Core.Specifications;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers
{
    [Authorize]
    public class OrdersController(IUnitOfWork unit, IMapper mapper) : BaseApiController
    {
        // 1. สร้างคำสั่งซื้อใหม่จากตะกร้า (เรียกใช้ก่อนส่งคำสั่งไป Stripe Confirm เพื่อผูกบิลเตรียมไว้)
        [HttpPost]
        public async Task<ActionResult<OrderDto>> CreateOrder([FromBody] int addressId)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            // 1. ดึงตะกร้าสินค้า
            var cartSpec = new CartWithItemsSpecification(userId!);
            var cart = await unit.Repository<Cart>().GetEntityWithSpec(cartSpec);

            if (cart == null || cart.CartItems == null || !cart.CartItems.Any())
                return BadRequest("ไม่พบตะกร้าสินค้า หรือตะกร้าของคุณว่างเปล่า");

            // ⭐️ 2. สร้างที่อยู่จำลอง (Dummy Address) เพื่อใช้ทดสอบระบบตัดเงิน
            // (เดี๋ยวพอเราทำหน้ากรอกที่อยู่ฝั่ง Angular เสร็จ ค่อยมาลบโค้ดส่วนนี้ทิ้งครับ)
            var dummyAddress = new Address
            {
                UserId = userId!,
                ReceiverName = "คุณศรราม (ทดสอบระบบ)",
                PhoneNumber = "0801234567",
                AddressLine = "123 ถนนแสงชูโต",
                SubDistrict = "ท่ามะขาม",
                District = "เมือง",
                Province = "กาญจนบุรี", // ขออนุญาตอิงตามพิกัดปัจจุบันนะครับ 😄
                PostalCode = "71000",
                IsDefault = true
            };

            unit.Repository<Address>().Add(dummyAddress);
            await unit.Complete(); // บันทึกที่อยู่จำลองลง Database ก่อน เพื่อให้ได้ ID จริงๆ มาใช้

            // 3. แปลงจาก CartItem -> OrderItem
            var orderItems = cart.CartItems.Select(item => new OrderItem
            {
                ProductId = item.ProductId,
                Price = item.Product.Price,
                Quantity = item.Quantity
            }).ToList();

            var totalAmount = orderItems.Sum(item => item.Price * item.Quantity);

            // 4. สร้างก้อนออเดอร์หลัก
            var order = new Order
            {
                BuyerId = userId!,
                ShopId = cart.CartItems.First().Product.ShopId,
                AddressId = dummyAddress.Id, // ⭐️ ใช้ ID ของที่อยู่ที่เพิ่งสร้างเมื่อกี้แทนตัวเลขที่รับมาจากหน้าบ้าน!
                TotalAmount = totalAmount,
                Status = OrderStatus.Pending,
                PaymentIntentId = cart.PaymentIntentId,
                OrderItems = orderItems
            };

            unit.Repository<Order>().Add(order);

            if (await unit.Complete())
            {
                var spec = new OrdersSpecification(order.Id);
                var savedOrder = await unit.Repository<Order>().GetEntityWithSpec(spec);
                return Ok(mapper.Map<OrderDto>(savedOrder));
            }

            return BadRequest("เกิดข้อผิดพลาดในการสร้างคำสั่งซื้อ");
        }

        // 2. ดึงคำสั่งซื้อทั้งหมดของผู้ซื้อคนปัจจุบัน (ประวัติการสั่งซื้อของฉัน)
        [HttpGet]
        public async Task<ActionResult<IReadOnlyList<OrderDto>>> GetOrdersForUser()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var spec = new OrdersSpecification(userId!);
            var orders = await unit.Repository<Order>().ListAsync(spec);

            return Ok(mapper.Map<IReadOnlyList<OrderDto>>(orders));
        }

        // 3. ดึงคำสั่งซื้อแยกตาม ID (ดูรายละเอียดรายออเดอร์)
        [HttpGet("{id}")]
        public async Task<ActionResult<OrderDto>> GetOrderById(int id)
        {
            var spec = new OrdersSpecification(id);
            var order = await unit.Repository<Order>().GetEntityWithSpec(spec);

            if (order == null) return NotFound("ไม่พบคำสั่งซื้อที่ระบุ");

            return Ok(mapper.Map<OrderDto>(order));
        }

        // 4. ดึงคำสั่งซื้อทั้งหมดของร้านค้า (สำหรับฝั่งผู้จำหน่ายจัดการออเดอร์ลูกค้า)
        [HttpGet("shop/{shopId}")]
        public async Task<ActionResult<IReadOnlyList<OrderDto>>> GetOrdersForShop(int shopId)
        {
            var spec = new OrdersSpecification(shopId, isShop: true);
            var orders = await unit.Repository<Order>().ListAsync(spec);

            return Ok(mapper.Map<IReadOnlyList<OrderDto>>(orders));
        }

        // 5. สแกน QR Code อัปเดตสถานะขนส่งพัสดุ
        [HttpPut("scan-shipment/{trackingNumber}")]
        public async Task<ActionResult<OrderDto>> ScanQRAndUpdateShipment(string trackingNumber)
        {
            var spec = new OrderByTrackingNumberSpecification(trackingNumber);
            var order = await unit.Repository<Order>().GetEntityWithSpec(spec);

            if (order == null)
                return NotFound("ไม่พบคำสั่งซื้อจาก QR Code นี้ หรือรหัสไม่ถูกต้อง");

            if (order.Status != OrderStatus.Processing)
                return BadRequest($"คำสั่งซื้อนี้ไม่ได้อยู่ในสถานะรอจัดส่ง (สถานะปัจจุบัน: {order.Status})");

            order.Status = OrderStatus.Shipped;
            unit.Repository<Order>().Update(order);

            if (await unit.Complete())
            {
                return Ok(mapper.Map<OrderDto>(order));
            }

            return BadRequest("เกิดข้อผิดพลาดในการบันทึกข้อมูลลงฐานข้อมูล");
        }
    }
}