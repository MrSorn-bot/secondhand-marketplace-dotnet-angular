using System.ComponentModel.DataAnnotations;

namespace API.DTOs
{
    public class RegisterDto
    {
     
            [Required(ErrorMessage = "กรุณาระบุชื่อผู้ใช้งาน")]
            public string Username { get; set; }

            [Required(ErrorMessage = "กรุณาระบุอีเมล")]
            [EmailAddress(ErrorMessage = "รูปแบบอีเมลไม่ถูกต้อง")]
            public string Email { get; set; }

            [Required(ErrorMessage = "กรุณาระบุรหัสผ่าน")]
            public string Password { get; set; }

            [Required(ErrorMessage = "กรุณาระบุเบอร์โทรศัพท์")]
            [Phone(ErrorMessage = "รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง")]
            public string PhoneNumber { get; set; }
        
    }
}
