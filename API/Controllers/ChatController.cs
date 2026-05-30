using API.DTOs;
using API.DTOs.CreateDtos;
using API.SignalR;
using AutoMapper;
using Core.Entities;
using Core.Entities.Communication;
using Core.Interface;
using Core.Interfaces;
using Core.Specifications;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity; // ⭐️ นำเข้า Identity เพื่อใช้งาน UserManager
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using System.Security.Claims;

namespace API.Controllers
{
    [Authorize]
    public class ChatController : BaseApiController
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly IHubContext<ChatHub> _chatHub;
        private readonly UserManager<AppUser> _userManager; // ⭐️ ใช้ UserManager แทน _context
        private readonly IFileUpload _fileUpload;
        // ⭐️ ถอด StoreContext ออก และ Inject UserManager เข้ามาแทน
        public ChatController(
                    IUnitOfWork unitOfWork,
                    IMapper mapper,
                    IHubContext<ChatHub> chatHub,
                    UserManager<AppUser> userManager,
                    IFileUpload fileUpload)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _chatHub = chatHub;
            _userManager = userManager;
            _fileUpload = fileUpload;
        }

        // ==========================================
        // 1. 📨 ส่งข้อความ (รองรับหลายรูปภาพ)
        // ==========================================
        [HttpPost]
        public async Task<ActionResult<MessageDto>> SendMessage([FromForm] CreateMessageDto msgDto)
        {
            var senderId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (senderId == msgDto.ReceiverId) return BadRequest("ไม่สามารถส่งข้อความหาตัวเองได้");

            var spec = new ChatWithMessagesSpecification(senderId, msgDto.ReceiverId, msgDto.ProductId, msgDto.ExchangeRequestId);
            var chat = await _unitOfWork.Repository<Chat>().GetEntityWithSpec(spec);

            if (chat == null)
            {
                chat = new Chat
                {
                    User1Id = senderId,
                    User2Id = msgDto.ReceiverId,
                    ProductId = msgDto.ProductId,
                    ExchangeRequestId = msgDto.ExchangeRequestId
                };
                _unitOfWork.Repository<Chat>().Add(chat);
                await _unitOfWork.Complete();
            }

            // ⭐️ จัดการอัปโหลดหลายรูป
            var uploadedImageUrls = new List<string>();
            if (msgDto.Files != null && msgDto.Files.Count > 0)
            {
                foreach (var file in msgDto.Files)
                {
                    var path = await _fileUpload.UploadFile(file, @"\images\chats");
                    uploadedImageUrls.Add(path);
                }
            }

            string finalImageUrl = uploadedImageUrls.Any() ? string.Join(",", uploadedImageUrls) : null;

            var message = new Message
            {
                ChatId = chat.Id,
                SenderId = senderId,
                MessageType = finalImageUrl != null ? "Image" : "Text",
                MessageText = msgDto.MessageText,
                ImageUrl = finalImageUrl,
                SentAt = DateTime.Now,
                IsRead = false
            };

            _unitOfWork.Repository<Message>().Add(message);

            if (await _unitOfWork.Complete())
            {
                var sender = await _userManager.FindByIdAsync(senderId);
                var messageDto = new MessageDto
                {
                    Id = message.Id,
                    ChatId = message.ChatId,
                    SenderId = message.SenderId,
                    SenderName = sender?.FullName,
                    MessageType = message.MessageType,
                    MessageText = message.MessageText,
                    ImageUrl = message.ImageUrl,
                    SentAt = message.SentAt,
                    IsRead = message.IsRead
                };

                var receiverConnectionId = ChatHub.GetConnectionIdByUserId(msgDto.ReceiverId);
                if (receiverConnectionId != null)
                {
                    await _chatHub.Clients.Client(receiverConnectionId).SendAsync("ReceiveNewMessage", messageDto);
                }

                return Ok(messageDto);
            }

            return BadRequest("ไม่สามารถส่งข้อความได้");
        }

        // ==========================================
        // ✏️ 2. แก้ไขข้อความ
        // ==========================================
        [HttpPut("message/{id}")]
        public async Task<ActionResult> EditMessage(int id, [FromBody] string newText)
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var message = await _unitOfWork.Repository<Message>().GetByIdAsync(id);

            if (message == null) return NotFound("ไม่พบข้อความ");
            if (message.SenderId != userId) return Unauthorized("แก้ไขได้เฉพาะข้อความของตัวเอง");

            message.MessageText = newText + " (แก้ไขแล้ว)";
            _unitOfWork.Repository<Message>().Update(message);

            if (await _unitOfWork.Complete()) return Ok(new { message = "แก้ไขสำเร็จ" });
            return BadRequest("แก้ไขข้อความไม่สำเร็จ");
        }

        // ==========================================
        // 🗑️ 3. ลบข้อความ (ยกเลิกข้อความ)
        // ==========================================
        [HttpDelete("message/{id}")]
        public async Task<ActionResult> DeleteMessage(int id)
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var message = await _unitOfWork.Repository<Message>().GetByIdAsync(id);

            if (message == null) return NotFound("ไม่พบข้อความ");
            if (message.SenderId != userId) return Unauthorized("ลบได้เฉพาะข้อความของตัวเอง");

            // ลบรูปแบบ Soft Delete (เปลี่ยนข้อความให้รู้ว่าถูกลบ)
            message.MessageText = "🚫 ข้อความถูกยกเลิกแล้ว";
            message.ImageUrl = null; // ล้างรูปทิ้ง

            _unitOfWork.Repository<Message>().Update(message);

            if (await _unitOfWork.Complete()) return Ok(new { message = "ลบข้อความสำเร็จ" });
            return BadRequest("ลบข้อความไม่สำเร็จ");
        }
        // 2. 📋 ดึงรายชื่อคนที่เราคุยด้วย (Chat List)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ChatDto>>> GetMyChats()
        {
            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            var spec = new UserChatsSpecification(currentUserId);
            var chats = await _unitOfWork.Repository<Chat>().ListAsync(spec);

            var chatDtos = chats.Select(c =>
            {
                var partner = c.User1Id == currentUserId ? c.User2 : c.User1;
                var lastMsg = c.Messages?.OrderByDescending(m => m.SentAt).FirstOrDefault();

                return new ChatDto
                {
                    Id = c.Id,
                    PartnerId = partner.Id,
                    PartnerName = partner.FullName,
                    ProductOwnerId = c.Product?.Shop?.UserId,
                    ExchangeRequestId = c.ExchangeRequestId,
                    ProductId = c.ProductId,
                    ProductName = c.Product?.Name,
                    ProductImageUrl = !string.IsNullOrEmpty(c.Product?.ImageUrl)
                                      ? c.Product.ImageUrl.Split(',')[0] : null,

                    LastMessage = lastMsg?.MessageText ?? (lastMsg?.ImageUrl != null ? "[ส่งรูปภาพ]" : ""),
                    LastMessageSentAt = lastMsg?.SentAt,
                    UnreadCount = c.Messages?.Count(m => m.SenderId != currentUserId && !m.IsRead) ?? 0
                };
            })
            .OrderByDescending(c => c.LastMessageSentAt)
            .ToList();

            return Ok(chatDtos);
        }

        // 3. 💬 ดึงประวัติข้อความ
        [HttpGet("{partnerId}")]
        public async Task<ActionResult<IEnumerable<MessageDto>>> GetChatMessages(string partnerId, [FromQuery] int? productId, [FromQuery] int? exchangeId)
        {
            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            var spec = new ChatWithMessagesSpecification(currentUserId, partnerId, productId, exchangeId);
            var chat = await _unitOfWork.Repository<Chat>().GetEntityWithSpec(spec);

            if (chat == null) return Ok(new List<MessageDto>());

            var unreadMessages = chat.Messages.Where(m => m.SenderId == partnerId && !m.IsRead).ToList();
            if (unreadMessages.Any())
            {
                foreach (var msg in unreadMessages)
                {
                    msg.IsRead = true;
                    // ⭐️ สั่ง Update ค่าการอ่านลง UnitOfWork
                    _unitOfWork.Repository<Message>().Update(msg);
                }
                // ⭐️ สั่งบันทึกข้อมูลผ่าน UnitOfWork แทน _context.SaveChangesAsync()
                await _unitOfWork.Complete();
            }

            var messageDtos = chat.Messages.OrderBy(m => m.SentAt).Select(m => new MessageDto
            {
                Id = m.Id,
                ChatId = m.ChatId,
                SenderId = m.SenderId,
                SenderName = m.Sender.FullName,
                MessageType = m.MessageType,
                MessageText = m.MessageText,
                ImageUrl = m.ImageUrl,
                SentAt = m.SentAt,
                IsRead = m.IsRead
            }).ToList();

            return Ok(messageDtos);
        }
    }
}