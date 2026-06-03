using Core.Entities.Enum;
using Microsoft.AspNetCore.Identity;

namespace Core.Entities;

public class AppUser : IdentityUser
{
    public string FullName { get; set; }
    public UserStatus Status { get; set; } = UserStatus.Active;

    public string? ProfilePictureUrl { get; set; }

    public ICollection<Address>? Addresses { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.Now;
}