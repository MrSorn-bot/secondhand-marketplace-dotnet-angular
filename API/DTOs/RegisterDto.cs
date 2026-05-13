using System.ComponentModel.DataAnnotations;

namespace API.DTOs
{
    public class RegisterDto
    {
     
            [Required(ErrorMessage = "กรุณาระบุชื่อผู้ใช้งาน")]
        public string FullName { get; set; } = string.Empty;


        [Required(ErrorMessage = "กรุณาระบุอีเมล")]
            [EmailAddress(ErrorMessage = "รูปแบบอีเมลไม่ถูกต้อง")]
            public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "กรุณาระบุรหัสผ่าน")]
            public string Password { get; set; } = string.Empty;

        [Required(ErrorMessage = "กรุณาระบุเบอร์โทรศัพท์")]
            [Phone(ErrorMessage = "รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง")]
            public string PhoneNumber { get; set; } = string.Empty;

    }
}
