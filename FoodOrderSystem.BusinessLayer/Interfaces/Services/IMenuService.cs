using FoodOrderSystem.Application.Common;
using FoodOrderSystem.Application.DTOs.Menu;

namespace FoodOrderSystem.Application.Interfaces.Services;

public interface IMenuService
{
    Task<PagedResult<MenuItemResponse>> GetMenuAsync(PagedRequest request, CancellationToken cancellationToken = default);
    Task<MenuItemResponse?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<MenuItemResponse> CreateAsync(MenuItemRequest request, string actor, CancellationToken cancellationToken = default);
    Task<MenuItemResponse?> UpdateAsync(Guid id, MenuItemRequest request, string actor, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid id, string actor, CancellationToken cancellationToken = default);
}
