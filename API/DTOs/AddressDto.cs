using System.ComponentModel.DataAnnotations;

namespace API.DTOs
{
    public class AddressDto
    {
        public int Id { get; set; }

        public string? ReceiverName { get; set; }

        [Required(ErrorMessage = "กรุณาระบุเบอร์โทรศัพท์")]
        [Phone(ErrorMessage = "รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง")]
        public string PhoneNumber { get; set; }

        [Required(ErrorMessage = "กรุณาระบุที่อยู่ (บ้านเลขที่, ซอย, ถนน)")]
        public string AddressLine { get; set; }

        [Required(ErrorMessage = "กรุณาระบุตำบล/แขวง")]
        public string SubDistrict { get; set; }

        [Required(ErrorMessage = "กรุณาระบุอำเภอ/เขต")]
        public string District { get; set; }

        [Required(ErrorMessage = "กรุณาระบุจังหวัด")]
        public string Province { get; set; }

        [Required(ErrorMessage = "กรุณาระบุรหัสไปรษณีย์")]
        public string PostalCode { get; set; }

        public bool IsDefault { get; set; }
    }
}