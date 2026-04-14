using System.ComponentModel.DataAnnotations;

namespace FoodOrderSystem.Application.DTOs.User;

public class UpdateUserProfileRequest
{
    [Required]
    public string FullName { get; set; } = string.Empty;

    [Required]
    public string PhoneNumber { get; set; } = string.Empty;

    [Required]
    public string Address { get; set; } = string.Empty;

    public string? ProfileImageUrl { get; set; }
    public string Gender { get; set; } = string.Empty;
    public IEnumerable<string> Interests { get; set; } = Enumerable.Empty<string>();
    public string PreferredContactMethod { get; set; } = string.Empty;
    public string Notes { get; set; } = string.Empty;
}
