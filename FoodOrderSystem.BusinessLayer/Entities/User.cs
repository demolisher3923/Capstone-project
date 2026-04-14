using FoodOrderSystem.Domain.Common;
using FoodOrderSystem.Domain.Enums;

namespace FoodOrderSystem.Domain.Entities;

public class User : BaseEntity
{
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string? ProfileImageUrl { get; set; }
    public string Gender { get; set; } = string.Empty;
    public string Interests { get; set; } = string.Empty;
    public string PreferredContactMethod { get; set; } = string.Empty;
    public string Notes { get; set; } = string.Empty;
    public UserRole Role { get; set; } = UserRole.User;

    public ICollection<CartItem> CartItems { get; set; } = new List<CartItem>();
    public ICollection<Order> Orders { get; set; } = new List<Order>();
}
