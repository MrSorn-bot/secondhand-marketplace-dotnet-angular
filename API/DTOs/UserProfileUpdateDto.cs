using Microsoft.AspNetCore.Http; // ⭐️ ต้องมีอันนี้ เพื่อให้มันรู้จัก IFormFile

namespace API.DTOs
{
    public class UserProfileUpdateDto
    {
        public string FullName { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;

        // ⭐️ ตัวรับไฟล์รูปภาพ (ใส่เครื่องหมาย ? เพื่อบอกว่าไม่ได้บังคับ ถ้าไม่เปลี่ยนรูปก็ไม่ต้องส่งมา)
        public IFormFile? ProfilePicture { get; set; }
    }
}