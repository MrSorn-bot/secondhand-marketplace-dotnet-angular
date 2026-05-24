using Microsoft.AspNetCore.Identity;

namespace Core.Entities;

public class AppUser : IdentityUser
{
    public string FullName { get; set; }    
    public bool Status { get; set; } = true;

    public ICollection<Address>? Addresses { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.Now;
}