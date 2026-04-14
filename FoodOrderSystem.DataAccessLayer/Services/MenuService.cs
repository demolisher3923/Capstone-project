using FoodOrderSystem.Application.Common;
using FoodOrderSystem.Application.DTOs.Menu;
using FoodOrderSystem.Application.Interfaces.Repositories;
using FoodOrderSystem.Application.Interfaces.Services;
using FoodOrderSystem.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace FoodOrderSystem.Infrastructure.Services;

public class MenuService : IMenuService
{
    private readonly IMenuItemRepository _menuItemRepository;

    public MenuService(IMenuItemRepository menuItemRepository)
    {
        _menuItemRepository = menuItemRepository;
    }

    public async Task<PagedResult<MenuItemResponse>> GetMenuAsync(PagedRequest request, CancellationToken cancellationToken = default)
    {
        var query = _menuItemRepository.Query().Where(x => x.IsActive);

        if (!string.IsNullOrWhiteSpace(request.SearchTerm))
        {
            var search = request.SearchTerm.Trim().ToLower();
            query = query.Where(x => x.Name.ToLower().Contains(search) || x.Category.ToLower().Contains(search));
        }

        query = request.SortBy?.ToLower() switch
        {
            "price" => request.SortDirection.ToLower() == "desc" ? query.OrderByDescending(x => x.Price) : query.OrderBy(x => x.Price),
            "category" => request.SortDirection.ToLower() == "desc" ? query.OrderByDescending(x => x.Category) : query.OrderBy(x => x.Category),
            _ => request.SortDirection.ToLower() == "desc" ? query.OrderByDescending(x => x.CreatedAt) : query.OrderBy(x => x.CreatedAt)
        };

        var totalCount = await query.CountAsync(cancellationToken);

        var items = await query
            .Skip((request.PageNumber - 1) * request.PageSize)
            .Take(request.PageSize)
            .Select(x => new MenuItemResponse
            {
                Id = x.Id,
                Name = x.Name,
                Description = x.Description,
                Price = x.Price,
                Category = x.Category,
                StockQuantity = x.StockQuantity,
                ImageUrl = x.ImageUrl,
                IsActive = x.IsActive
            })
            .ToListAsync(cancellationToken);

        return new PagedResult<MenuItemResponse>
        {
            Items = items,
            TotalCount = totalCount,
            PageNumber = request.PageNumber,
            PageSize = request.PageSize
        };
    }

    public async Task<MenuItemResponse?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var item = await _menuItemRepository.GetByIdAsync(id, cancellationToken);
        if (item is null || !item.IsActive)
        {
            return null;
        }

        return new MenuItemResponse
        {
            Id = item.Id,
            Name = item.Name,
            Description = item.Description,
            Price = item.Price,
            Category = item.Category,
            StockQuantity = item.StockQuantity,
            ImageUrl = item.ImageUrl,
            IsActive = item.IsActive
        };
    }

    public async Task<MenuItemResponse> CreateAsync(MenuItemRequest request, string actor, CancellationToken cancellationToken = default)
    {
        var entity = new MenuItem
        {
            Name = request.Name,
            Description = request.Description,
            Price = request.Price,
            Category = request.Category,
            StockQuantity = request.StockQuantity,
            ImageUrl = request.ImageUrl,
            CreatedBy = actor
        };

        await _menuItemRepository.AddAsync(entity, cancellationToken);
        await _menuItemRepository.SaveChangesAsync(cancellationToken);

        return await GetByIdAsync(entity.Id, cancellationToken) ?? throw new InvalidOperationException("Failed to load created menu item.");
    }

    public async Task<MenuItemResponse?> UpdateAsync(Guid id, MenuItemRequest request, string actor, CancellationToken cancellationToken = default)
    {
        var entity = await _menuItemRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null || !entity.IsActive)
        {
            return null;
        }

        entity.Name = request.Name;
        entity.Description = request.Description;
        entity.Price = request.Price;
        entity.Category = request.Category;
        entity.StockQuantity = request.StockQuantity;
        entity.ImageUrl = request.ImageUrl;
        entity.UpdatedAt = DateTime.UtcNow;
        entity.UpdatedBy = actor;

        _menuItemRepository.Update(entity);
        await _menuItemRepository.SaveChangesAsync(cancellationToken);

        return await GetByIdAsync(entity.Id, cancellationToken);
    }

    public async Task<bool> DeleteAsync(Guid id, string actor, CancellationToken cancellationToken = default)
    {
        var entity = await _menuItemRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null || !entity.IsActive)
        {
            return false;
        }

        entity.IsActive = false;
        entity.UpdatedAt = DateTime.UtcNow;
        entity.UpdatedBy = actor;

        _menuItemRepository.Update(entity);
        await _menuItemRepository.SaveChangesAsync(cancellationToken);

        return true;
    }
}
