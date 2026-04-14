using FoodOrderSystem.Domain.Common;

namespace FoodOrderSystem.Domain.Entities;

public class CartItem : BaseEntity
{
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;

    public Guid MenuItemId { get; set; }
    public MenuItem MenuItem { get; set; } = null!;

    public int Quantity { get; set; }
}
