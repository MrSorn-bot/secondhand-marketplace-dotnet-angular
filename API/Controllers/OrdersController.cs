using API.DTOs;
using AutoMapper;
using Core.Entities;
using Core.Entities.Enum;
using Core.Entities.OrderAggregate;
using Core.Interface.Specifications;
using Core.Interfaces;
using Core.Specifications;
using Infrastructure.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Core.Entities.Communication;
namespace API.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController(IUnitOfWork unit, IMapper mapper, IPaymentService paymentService) : BaseApiController
    {
        // =======================================================
        // 🛍️ 1. โซนสำหรับผู้ซื้อ (Buyer)
        // =======================================================

        [HttpPost]
        // ⭐️ เปลี่ยน Return Type เป็น IReadOnlyList เพราะตอนนี้จะได้กลับมาหลายออเดอร์
        public async Task<ActionResult<IReadOnlyList<OrderDto>>> CreateOrder([FromBody] int addressId)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var cart = await unit.Repository<Cart>().GetEntityWithSpec(new CartWithItemsSpecification(userId!));

            if (cart == null || !cart.CartItems.Any())
                return BadRequest("ตะกร้าสินค้าว่างเปล่า");

            var userAddress = await unit.Repository<Address>().GetByIdAsync(addressId);
            if (userAddress == null) return BadRequest("ไม่พบที่อยู่ที่เลือก");

            // ========================================================
            // ⭐️ ลอจิกใหม่: ตัวแปรสำหรับจัดกลุ่มสินค้าและราคา แยกตามร้านค้า
            // ========================================================
            var orderItemsByShop = new Dictionary<int, List<OrderItem>>();
            var totalAmountByShop = new Dictionary<int, decimal>();

            // ⚡️ 1. วนลูปเช็คสต๊อก และจัดกลุ่มสินค้าใส่ร้านของใครของมัน
            foreach (var item in cart.CartItems)
            {
                var product = await unit.Repository<Product>().GetByIdAsync(item.ProductId);
                if (product == null) return BadRequest($"ไม่พบสินค้ารหัส {item.ProductId} ในระบบ");

                if (product.Quantity < item.Quantity)
                {
                    return BadRequest($"ขออภัย สินค้า '{product.Name}' มีจำนวนไม่พอ (เหลือเพียง {product.Quantity} ชิ้น)");
                }

                // ถ้าเพิ่งเคยเจอสินค้าร้านนี้เป็นชิ้นแรก ให้สร้างพื้นที่เก็บข้อมูลรอไว้
                if (!orderItemsByShop.ContainsKey(product.ShopId))
                {
                    orderItemsByShop[product.ShopId] = new List<OrderItem>();
                    totalAmountByShop[product.ShopId] = 0;
                }

                // เพิ่มสินค้าเข้ากลุ่มของร้านนั้นๆ
                orderItemsByShop[product.ShopId].Add(new OrderItem
                {
                    ProductId = product.Id,
                    ProductName = product.Name,
                    ProductImageUrl = string.IsNullOrEmpty(product.ImageUrl) ? "" : product.ImageUrl.Split(',')[0],
                    Price = product.Price,
                    Quantity = item.Quantity,
                    ConditionGrade = product.ConditionGrade,
                    DefectDescription = product.DefectDescription
                });

                // ⭐️ แยกคำนวณราคารวมของแต่ละร้าน
                totalAmountByShop[product.ShopId] += (product.Price * item.Quantity);

                // --- ลอจิกหักสต๊อก กวาดล้างตะกร้า และยกเลิกแลกเปลี่ยน (คงเดิมของคุณศรราม) ---
                product.Quantity -= item.Quantity;

                if (product.Quantity <= 0)
                {
                    product.Quantity = 0;
                    product.Status = ProductStatus.Sold;

                    var allExchanges = await unit.Repository<ExchangeRequest>().ListAllAsync();
                    var pendingExchanges = allExchanges.Where(e =>
                        (e.OwnerProductId == product.Id || e.OfferedProductId == product.Id)
                        && e.Status == ExchangeStatus.Pending).ToList();

                    foreach (var exchange in pendingExchanges)
                    {
                        exchange.Status = ExchangeStatus.Cancelled;
                        unit.Repository<ExchangeRequest>().Update(exchange);
                    }

                    var allCarts = await unit.Repository<Cart>().ListAllAsync();
                    foreach (var c in allCarts)
                    {
                        if (c.UserId == userId) continue;

                        var cartItem = c.CartItems?.FirstOrDefault(ci => ci.ProductId == product.Id);
                        if (cartItem != null)
                        {
                            c.CartItems!.Remove(cartItem);
                            if (c.CartItems.Count == 0) unit.Repository<Cart>().Remove(c);
                            else unit.Repository<Cart>().Update(c);
                        }
                    }
                }
                unit.Repository<Product>().Update(product);
            }

            var createdOrders = new List<Order>();

            // ⚡️ 2. วนลูปสร้างคำสั่งซื้อ (Order) ตามจำนวนร้านค้าที่จัดกลุ่มไว้
            foreach (var shopId in orderItemsByShop.Keys)
            {
                var order = new Order
                {
                    BuyerId = userId!,
                    ShopId = shopId, // ⭐️ กำหนดรหัสร้านค้าให้ถูกต้อง
                    TotalAmount = totalAmountByShop[shopId], // ⭐️ ยอดรวมเฉพาะร้านนี้
                    Status = OrderStatus.PaymentReceived,
                    PaymentIntentId = cart.PaymentIntentId, // ⭐️ ทุกออเดอร์ในรอบนี้ จะใช้ PaymentIntentId เดียวกัน

                    ShippingAddress = new OrderShippingAddress
                    {
                        ReceiverName = userAddress.ReceiverName,
                        PhoneNumber = userAddress.PhoneNumber,
                        AddressLine = userAddress.AddressLine,
                        SubDistrict = userAddress.SubDistrict,
                        District = userAddress.District,
                        Province = userAddress.Province,
                        PostalCode = userAddress.PostalCode
                    },
                    OrderItems = orderItemsByShop[shopId]
                };

                unit.Repository<Order>().Add(order);
                createdOrders.Add(order); // เก็บใส่ลิสต์ไว้ส่งกลับไปให้ Frontend
            }

            // 🗑️ 3. ลบตะกร้าสินค้าของตัวเองหลังจากสั่งซื้อสำเร็จ
            unit.Repository<Cart>().Remove(cart);

            // บันทึกการเปลี่ยนแปลงทั้งหมด
            if (await unit.Complete())
            {
                return Ok(mapper.Map<IReadOnlyList<OrderDto>>(createdOrders)); // ⭐️ ส่งลิสต์ออเดอร์ที่ถูกแตกแล้วกลับไป
            }

            return BadRequest("เกิดข้อผิดพลาดในการบันทึกคำสั่งซื้อ");
        }
        [HttpGet]
        public async Task<ActionResult<IReadOnlyList<OrderDto>>> GetOrdersForUser()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var spec = new OrdersSpecification(userId!);
            var orders = await unit.Repository<Order>().ListAsync(spec);

            return Ok(mapper.Map<IReadOnlyList<OrderDto>>(orders));
        }

        [HttpPut("{id}/shipping-address")]
        public async Task<ActionResult<OrderDto>> UpdateOrderShippingAddress(int id, [FromBody] OrderShippingAddressDto addressDto)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var order = await unit.Repository<Order>().GetEntityWithSpec(new OrdersSpecification(id));

            if (order == null) return NotFound("ไม่พบคำสั่งซื้อ");
            if (order.BuyerId != userId) return Forbid();

            if (order.Status != OrderStatus.Pending && order.Status != OrderStatus.PaymentReceived)
                return BadRequest("ไม่สามารถแก้ไขที่อยู่ได้ เนื่องจากร้านค้าเริ่มเตรียมพัสดุแล้ว");

            order.ShippingAddress = mapper.Map<OrderShippingAddress>(addressDto);
            unit.Repository<Order>().Update(order);

            if (await unit.Complete()) return Ok(mapper.Map<OrderDto>(order));

            return BadRequest("เกิดข้อผิดพลาดในการบันทึกที่อยู่");
        }


        // =======================================================
        // 🏪 2. โซนสำหรับผู้ขาย (Seller) / แอดมินจัดการระบบ
        // =======================================================

        [HttpGet("shop/{shopId}")]
        public async Task<ActionResult<IReadOnlyList<OrderDto>>> GetOrdersForShop(int shopId)
        {
            var spec = new OrdersSpecification(shopId, isShop: true);
            var orders = await unit.Repository<Order>().ListAsync(spec);

            return Ok(mapper.Map<IReadOnlyList<OrderDto>>(orders));
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<OrderDto>> GetOrderById(int id)
        {
            var order = await unit.Repository<Order>().GetEntityWithSpec(new OrdersSpecification(id));
            if (order == null) return NotFound("ไม่พบคำสั่งซื้อที่ระบุ");

            return Ok(mapper.Map<OrderDto>(order));
        }

        [HttpPut("{id}/confirm")]
        public async Task<ActionResult<OrderDto>> ConfirmOrderAndGenerateTracking(int id)
        {
            var order = await unit.Repository<Order>().GetEntityWithSpec(new OrdersSpecification(id));
            if (order == null) return NotFound("ไม่พบคำสั่งซื้อ");

            if (order.Status != OrderStatus.PaymentReceived)
                return BadRequest("ไม่สามารถยืนยันได้ คำสั่งซื้อนี้ถูกยืนยันไปแล้ว หรือยังไม่ได้รับการชำระเงิน");

            var randomCode = new Random().Next(1000, 9999);
            order.TrackingNumber = $"TH-{DateTime.Now:yyyyMMdd}-{randomCode}";
            order.Status = OrderStatus.Processing;

            unit.Repository<Order>().Update(order);

            if (await unit.Complete()) return Ok(mapper.Map<OrderDto>(order));

            return BadRequest("เกิดข้อผิดพลาดในการยืนยันคำสั่งซื้อ");
        }

        [HttpPut("{id}/refund")]
        public async Task<ActionResult<OrderDto>> RefundOrder(int id)
        {
            var spec = new OrdersSpecification(id);
            var order = await unit.Repository<Order>().GetEntityWithSpec(spec);

            if (order == null) return NotFound("ไม่พบคำสั่งซื้อที่ระบุ");

            if (order.Status == OrderStatus.Pending)
                return BadRequest("คำสั่งซื้อนี้ยังไม่มีการชำระเงินเข้ามา ไม่สามารถทำรายการคืนเงินได้");

            if (order.Status == OrderStatus.Cancelled)
                return BadRequest("คำสั่งซื้อนี้ถูกยกเลิกหรือคืนเงินไปแล้วก่อนหน้านี้");

            try
            {
                if (!string.IsNullOrEmpty(order.PaymentIntentId))
                {
                    var refundStatus = await paymentService.RefundPayment(order.PaymentIntentId);
                }
            }
            catch (Exception ex)
            {
                return BadRequest($"เกิดข้อผิดพลาดจากระบบ Stripe: {ex.Message}");
            }

            foreach (var item in order.OrderItems)
            {
                if (item.ProductId.HasValue)
                {
                    var product = await unit.Repository<Product>().GetByIdAsync(item.ProductId.Value);

                    if (product != null)
                    {
                        product.Quantity += item.Quantity;
                        product.Status = ProductStatus.Active;
                        unit.Repository<Product>().Update(product);
                    }
                }
            }

            order.Status = OrderStatus.Refunded;
            unit.Repository<Order>().Update(order);

            if (await unit.Complete()) return Ok(mapper.Map<OrderDto>(order));

            return BadRequest("เกิดข้อผิดพลาดในขั้นตอนกระบวนการคืนเงินและสต๊อกสินค้า");
        }

        [HttpGet("{id}/shipping-label")]
        public async Task<IActionResult> GetShippingLabel(int id)
        {
            var order = await unit.Repository<Order>().GetEntityWithSpec(new OrdersSpecification(id));
            if (order == null) return NotFound();

            var pdfService = new PdfService();
            var pdfBytes = pdfService.GenerateShippingLabel(order);

            return File(pdfBytes, "application/pdf", $"ShippingLabel_{id}.pdf");
        }


        // =======================================================
        // 🚚 3. โซนสำหรับพนักงานขนส่ง (Courier / System)
        // =======================================================

        [HttpPut("scan-shipment/{trackingNumber}")]
        public async Task<ActionResult<OrderDto>> ScanAndUpdateShipment(string trackingNumber)
        {
            var spec = new OrderByTrackingNumberSpecification(trackingNumber);
            var order = await unit.Repository<Order>().GetEntityWithSpec(spec);

            if (order == null)
                return NotFound(new { message = "ไม่พบคำสั่งซื้อ หรือรหัสพัสดุไม่ถูกต้อง" });

            if (order.Status == OrderStatus.Shipped)
                return BadRequest(new { message = "พัสดุชิ้นนี้ถูกสแกนจัดส่งไปแล้ว" });

            if (order.Status != OrderStatus.Processing)
                return BadRequest(new { message = "คำสั่งซื้อนี้ยังไม่ได้แพ็ค หรือสถานะไม่ถูกต้อง" });

            order.Status = OrderStatus.Shipped;
            unit.Repository<Order>().Update(order);

            if (await unit.Complete()) return Ok(mapper.Map<OrderDto>(order));

            return BadRequest(new { message = "เกิดข้อผิดพลาดในการบันทึกข้อมูล" });
        }

        [AllowAnonymous]
        [HttpGet("qr-scan/{trackingNumber}")]
        public async Task<ActionResult> MobileQRScan(string trackingNumber)
        {
            var spec = new OrderByTrackingNumberSpecification(trackingNumber);
            var order = await unit.Repository<Order>().GetEntityWithSpec(spec);

            if (order == null)
                return NotFound("❌ ไม่พบคำสั่งซื้อจาก QR Code นี้ หรือรหัสไม่ถูกต้อง");

            if (order.Status == OrderStatus.Completed)
            {
                var alreadyCompletedHtml = $@"
                    <html><head><meta charset='utf-8'></head><body style='font-family: Arial; text-align: center; padding: 50px; background-color: #f0fdf4;'>
                        <h1 style='color: #16a34a; font-size: 50px;'>✅</h1>
                        <h2 style='color: #166534;'>ลูกค้ารับพัสดุชิ้นนี้ไปแล้ว!</h2>
                    </body></html>";
                return Content(alreadyCompletedHtml, "text/html; charset=utf-8");
            }

            if (order.Status != OrderStatus.Shipped)
            {
                var errorHtml = $@"
                    <html><head><meta charset='utf-8'></head><body style='font-family: Arial; text-align: center; padding: 50px; background-color: #fef2f2;'>
                        <h1 style='color: #dc2626; font-size: 50px;'>❌</h1>
                        <h2 style='color: #991b1b;'>ยังไม่สามารถส่งมอบได้!</h2>
                        <p style='color: #b91c1c;'>สถานะปัจจุบันคือ: {order.Status}</p>
                    </body></html>";
                return Content(errorHtml, "text/html; charset=utf-8");
            }

            order.Status = OrderStatus.Completed;
            unit.Repository<Order>().Update(order);

            if (await unit.Complete())
            {
                var htmlResponse = $@"
                    <html>
                    <head><meta charset='utf-8'></head>
                    <body style='font-family: Arial; text-align: center; padding: 50px; background-color: #f0fdf4;'>
                        <h1 style='color: #16a34a; font-size: 60px;'>🎉</h1>
                        <h2 style='color: #166534;'>จัดส่งสำเร็จ!</h2>
                        <p style='color: #15803d; font-size: 18px;'>พัสดุรหัส <b>{trackingNumber}</b><br>ได้ถูกส่งมอบถึงมือลูกค้าเรียบร้อยแล้ว</p>
                    </body>
                    </html>";
                return Content(htmlResponse, "text/html; charset=utf-8");
            }

            return BadRequest("เกิดข้อผิดพลาดในการบันทึกข้อมูลลงฐานข้อมูล");
        }
    }
}