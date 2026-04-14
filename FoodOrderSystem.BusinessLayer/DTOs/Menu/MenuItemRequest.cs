using System.ComponentModel.DataAnnotations;

namespace FoodOrderSystem.Application.DTOs.Menu;

public class MenuItemRequest
{
    [Required]
    public string Name { get; set; } = string.Empty;

    [Required]
    public string Description { get; set; } = string.Empty;

    [Range(1, 100000)]
    public decimal Price { get; set; }

    [Required]
    public string Category { get; set; } = string.Empty;

    [Range(0, 100000)]
    public int StockQuantity { get; set; }

    public string? ImageUrl { get; set; }
}
