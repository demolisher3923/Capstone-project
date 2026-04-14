using FoodOrderSystem.Application.DTOs.Cart;

namespace FoodOrderSystem.Application.Interfaces.Services;

public interface ICartService
{
    Task<IEnumerable<CartItemResponse>> GetUserCartAsync(Guid userId, CancellationToken cancellationToken = default);
    Task AddToCartAsync(Guid userId, AddToCartRequest request, string actor, CancellationToken cancellationToken = default);
    Task RemoveFromCartAsync(Guid userId, Guid cartItemId, CancellationToken cancellationToken = default);
    Task ClearCartAsync(Guid userId, CancellationToken cancellationToken = default);
}
