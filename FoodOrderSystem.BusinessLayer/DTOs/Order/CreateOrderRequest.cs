using System.ComponentModel.DataAnnotations;

namespace FoodOrderSystem.Application.DTOs.Order;

public class CreateOrderRequest
{
    [Required]
    public string DeliveryAddress { get; set; } = string.Empty;
}
