using System.ComponentModel.DataAnnotations;

namespace API.DTOs;

public class CategoryCreateDto
{
    [Required(ErrorMessage = "กรุณาระบุชื่อหมวดหมู่")]
    public string CategoryName { get; set; } = string.Empty;
}