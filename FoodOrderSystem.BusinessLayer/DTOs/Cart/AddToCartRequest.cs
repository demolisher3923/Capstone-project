using System.ComponentModel.DataAnnotations;

namespace FoodOrderSystem.Application.DTOs.Cart;

public class AddToCartRequest
{
    [Required]
    public Guid MenuItemId { get; set; }

    [Range(1, 100)]
    public int Quantity { get; set; }
}
