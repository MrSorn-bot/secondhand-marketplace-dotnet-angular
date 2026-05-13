using API.DTOs;
using API.Extensions; // <--- ต้องเพิ่มบรรทัดนี้เพื่อให้หายแดง
using Core.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers;

public class AccountController(SignInManager<AppUser> signInManager) : BaseApiController
{
    [HttpPost("register")]
    public async Task<ActionResult> Register(RegisterDto registerDto)
    {
        var user = new AppUser
        {
            FullName = registerDto.FullName, 
            UserName = registerDto.Email,   
            Email = registerDto.Email,
            PhoneNumber = registerDto.PhoneNumber
        };

        var result = await signInManager.UserManager.CreateAsync(user, registerDto.Password);

        if (!result.Succeeded)
        {
            foreach (var error in result.Errors)
            {
                ModelState.AddModelError(error.Code, error.Description);
            }

            return ValidationProblem();
        }

        return Ok();
    }

    [Authorize]
    [HttpPost("logout")]
    public async Task<ActionResult> Logout()
    {
        await signInManager.SignOutAsync();
        return NoContent();
    }

    [HttpGet("user-info")]
    public async Task<ActionResult> GetUserInfo()
    {
        if (User.Identity?.IsAuthenticated == false) return NoContent();

        var user = await signInManager.UserManager.GetUserByEmailWithAddress(User);

        return Ok(new
        {
            user.FullName,
            user.Email,
            user.PhoneNumber,
            user.Status,
            Address = user.Address?.ToDto(), // เปลี่ยนเป็น user.Address
            Roles = User.FindFirstValue(ClaimTypes.Role)
        });
    }

    [HttpGet("auth-status")]
    public ActionResult GetAuthState()
    {
        return Ok(new
        {
            IsAuthenticated = User.Identity?.IsAuthenticated ?? false
        });
    }

    [Authorize]
    [HttpPost("address")]
    public async Task<ActionResult<AddressDto>> CreateOrUpdateAddress(AddressDto addressDto)
    {
        var user = await signInManager.UserManager.GetUserByEmailWithAddress(User);

        if (user.Address == null) // เปลี่ยนเป็น user.Address
        {
            user.Address = addressDto.ToEntity(); // เปลี่ยนเป็น user.Address
        }
        else
        {
            user.Address.UpdateFromDto(addressDto); // เปลี่ยนเป็น user.Address
        }

        var result = await signInManager.UserManager.UpdateAsync(user);

        if (!result.Succeeded) return BadRequest("เกิดข้อผิดพลาดในการอัปเดตที่อยู่");

        return Ok(user.Address.ToDto()); // เปลี่ยนเป็น user.Address
    }
}