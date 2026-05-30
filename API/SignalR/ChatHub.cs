using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using System.Collections.Concurrent;
using System.Security.Claims;

namespace API.SignalR;

[Authorize]
public class ChatHub : Hub
{
    // ⭐️ เก็บความเชื่อมโยงระหว่าง UserId -> ConnectionId
    private static readonly ConcurrentDictionary<string, string> UserConnections = new();

    public override Task OnConnectedAsync()
    {
        // ดึง UserId จาก Token ของคนที่กำลังเชื่อมต่อ
        var userId = Context.User?.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (!string.IsNullOrEmpty(userId))
        {
            UserConnections[userId] = Context.ConnectionId;
        }

        return base.OnConnectedAsync();
    }

    public override Task OnDisconnectedAsync(Exception? exception)
    {
        var userId = Context.User?.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (!string.IsNullOrEmpty(userId))
        {
            UserConnections.TryRemove(userId, out _);
        }

        return base.OnDisconnectedAsync(exception);
    }

    // ฟังก์ชันสำหรับให้ระบบหลังบ้านเรียกใช้ เพื่อหาว่าเพื่อนที่เราจะส่งแชทไปหา ออนไลน์อยู่ไหม
    public static string? GetConnectionIdByUserId(string userId)
    {
        UserConnections.TryGetValue(userId, out var connectionId);
        return connectionId;
    }
}