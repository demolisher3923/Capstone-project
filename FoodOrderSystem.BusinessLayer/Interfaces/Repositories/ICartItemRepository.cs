using FoodOrderSystem.Domain.Entities;

namespace FoodOrderSystem.Application.Interfaces.Repositories;

public interface ICartItemRepository : IRepository<CartItem>
{
    Task<List<CartItem>> GetUserCartItemsAsync(Guid userId, CancellationToken cancellationToken = default);
    Task<CartItem?> GetByUserAndMenuItemAsync(Guid userId, Guid menuItemId, CancellationToken cancellationToken = default);
}
