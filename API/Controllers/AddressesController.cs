using System.Security.Claims;
using API.DTOs;
using AutoMapper;
using Core.Entities;
using Core.Interfaces;
using Core.Specifications;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [Authorize] // บังคับว่าต้องล็อกอินถึงจะจัดการที่อยู่ได้
    public class AddressesController(IUnitOfWork unit, IMapper mapper) : BaseApiController
    {
        // 1. ดึงที่อยู่ทั้งหมดของฉัน (Read)
        [HttpGet]
        public async Task<ActionResult<IReadOnlyList<AddressDto>>> GetUserAddresses()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var spec = new AddressByUserIdSpecification(userId!);
            var addresses = await unit.Repository<Address>().ListAsync(spec);

            return Ok(mapper.Map<IReadOnlyList<AddressDto>>(addresses));
        }

        // 2. ดึงที่อยู่ตาม ID (Read)
        [HttpGet("{id}")]
        public async Task<ActionResult<AddressDto>> GetAddressById(int id)
        {
            var address = await unit.Repository<Address>().GetByIdAsync(id);
            if (address == null) return NotFound();

            // เช็คความปลอดภัย: ป้องกันคนอื่นแอบดูที่อยู่คนอื่น
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (address.UserId != userId) return Forbid();

            return Ok(mapper.Map<AddressDto>(address));
        }

        // 3. เพิ่มที่อยู่ใหม่ (Create)
        [HttpPost]
        public async Task<ActionResult<AddressDto>> CreateAddress(AddressDto addressDto)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var address = mapper.Map<Address>(addressDto);

            address.UserId = userId!; // ผูกที่อยู่กับ User ที่กำลังล็อกอินอัตโนมัติ

            unit.Repository<Address>().Add(address);

            if (await unit.Complete())
            {
                return Ok(mapper.Map<AddressDto>(address));
            }

            return BadRequest("เกิดข้อผิดพลาดในการบันทึกที่อยู่");
        }
        // 5. อัปเดต/แก้ไขที่อยู่ (Update)
        [HttpPut("{id}")]
        public async Task<ActionResult<AddressDto>> UpdateAddress(int id, AddressDto addressDto)
        {
            // 1. หาที่อยู่เดิมในฐานข้อมูล
            var address = await unit.Repository<Address>().GetByIdAsync(id);
            if (address == null) return NotFound();

            // 2. เช็คความปลอดภัย: ป้องกันคนอื่นมาแอบแก้ที่อยู่ของเรา
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (address.UserId != userId) return Forbid();

            // 3. เอาข้อมูลใหม่จากหน้าบ้าน (addressDto) ไปเขียนทับข้อมูลเดิม (address)
            mapper.Map(addressDto, address);

            unit.Repository<Address>().Update(address);

            if (await unit.Complete())
            {
                return Ok(mapper.Map<AddressDto>(address));
            }

            return BadRequest("เกิดข้อผิดพลาดในการอัปเดตที่อยู่");
        }
        // 4. ลบที่อยู่ (Delete)
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteAddress(int id)
        {
            var address = await unit.Repository<Address>().GetByIdAsync(id);
            if (address == null) return NotFound();

            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (address.UserId != userId) return Forbid();

            unit.Repository<Address>().Remove(address);

            if (await unit.Complete()) return Ok();

            return BadRequest("เกิดข้อผิดพลาดในการลบที่อยู่");
        }

    }
}