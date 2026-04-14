using FoodOrderSystem.Application.DTOs.Cart;
using FoodOrderSystem.Application.Interfaces.Repositories;
using FoodOrderSystem.Application.Interfaces.Services;

namespace FoodOrderSystem.Infrastructure.Services;

public class CartService : ICartService
{
    private readonly ICartItemRepository _cartItemRepository;
    private readonly IMenuItemRepository _menuItemRepository;

    public CartService(ICartItemRepository cartItemRepository, IMenuItemRepository menuItemRepository)
    {
        _cartItemRepository = cartItemRepository;
        _menuItemRepository = menuItemRepository;
    }

    public async Task<IEnumerable<CartItemResponse>> GetUserCartAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        var items = await _cartItemRepository.GetUserCartItemsAsync(userId, cancellationToken);
        return items.Select(x => new CartItemResponse
        {
            Id = x.Id,
            MenuItemId = x.MenuItemId,
            MenuItemName = x.MenuItem.Name,
            UnitPrice = x.MenuItem.Price,
            Quantity = x.Quantity,
            TotalPrice = x.MenuItem.Price * x.Quantity
        });
    }

    public async Task AddToCartAsync(Guid userId, AddToCartRequest request, string actor, CancellationToken cancellationToken = default)
    {
        var menuItem = await _menuItemRepository.GetByIdAsync(request.MenuItemId, cancellationToken)
            ?? throw new InvalidOperationException("Menu item not found.");

        if (!menuItem.IsActive || menuItem.StockQuantity < request.Quantity)
        {
            throw new InvalidOperationException("Requested item is unavailable in the selected quantity.");
        }

        var existing = await _cartItemRepository.GetByUserAndMenuItemAsync(userId, request.MenuItemId, cancellationToken);
        if (existing is not null)
        {
            existing.Quantity += request.Quantity;
            existing.UpdatedAt = DateTime.UtcNow;
            existing.UpdatedBy = actor;
            _cartItemRepository.Update(existing);
        }
        else
        {
            await _cartItemRepository.AddAsync(new Domain.Entities.CartItem
            {
                UserId = userId,
                MenuItemId = request.MenuItemId,
                Quantity = request.Quantity,
                CreatedBy = actor
            }, cancellationToken);
        }

        await _cartItemRepository.SaveChangesAsync(cancellationToken);
    }

    public async Task RemoveFromCartAsync(Guid userId, Guid cartItemId, CancellationToken cancellationToken = default)
    {
        var cartItem = await _cartItemRepository.GetByIdAsync(cartItemId, cancellationToken)
            ?? throw new InvalidOperationException("Cart item not found.");

        if (cartItem.UserId != userId)
        {
            throw new UnauthorizedAccessException("You can only remove your own cart items.");
        }

        _cartItemRepository.Delete(cartItem);
        await _cartItemRepository.SaveChangesAsync(cancellationToken);
    }

    public async Task ClearCartAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        var items = await _cartItemRepository.GetUserCartItemsAsync(userId, cancellationToken);
        foreach (var item in items)
        {
            _cartItemRepository.Delete(item);
        }

        await _cartItemRepository.SaveChangesAsync(cancellationToken);
    }
}
