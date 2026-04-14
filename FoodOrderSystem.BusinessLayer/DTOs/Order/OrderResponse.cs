namespace FoodOrderSystem.Application.DTOs.Order;

public class OrderResponse
{
    public Guid Id { get; set; }
    public string Status { get; set; } = string.Empty;
    public decimal TotalAmount { get; set; }
    public string DeliveryAddress { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public IEnumerable<OrderItemResponse> Items { get; set; } = Enumerable.Empty<OrderItemResponse>();
}

public class OrderItemResponse
{
    public Guid MenuItemId { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
}
