using API.Controllers;
using Core.Entities;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [AllowAnonymous] // ปล่อยให้เข้าถึงได้โดยไม่ต้องล็อกอิน
    public class LocationsController(IUnitOfWork unit) : BaseApiController
    {
        [HttpGet("thai-addresses")]
        public async Task<ActionResult<IReadOnlyList<ThaiAddress>>> GetThaiAddresses()
        {
            // ดึงข้อมูลทั้งหมดจาก Database แล้วส่งให้ Angular
            var addresses = await unit.Repository<ThaiAddress>().ListAllAsync();
            return Ok(addresses);
        }
    }
}