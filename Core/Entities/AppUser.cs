using Microsoft.AspNetCore.Identity;

namespace Core.Entities;

public class AppUser : IdentityUser
{
    public bool Status { get; set; } = true;

    public Address? Address { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.Now;
}