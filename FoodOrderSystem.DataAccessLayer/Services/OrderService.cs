using FoodOrderSystem.Application.Common;
using FoodOrderSystem.Application.DTOs.Order;
using FoodOrderSystem.Application.Interfaces.Repositories;
using FoodOrderSystem.Application.Interfaces.Services;
using FoodOrderSystem.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace FoodOrderSystem.Infrastructure.Services;

public class OrderService : IOrderService
{
    private readonly IOrderRepository _orderRepository;
    private readonly ICartItemRepository _cartItemRepository;
    private readonly IMenuItemRepository _menuItemRepository;

    public OrderService(IOrderRepository orderRepository, ICartItemRepository cartItemRepository, IMenuItemRepository menuItemRepository)
    {
        _orderRepository = orderRepository;
        _cartItemRepository = cartItemRepository;
        _menuItemRepository = menuItemRepository;
    }

    public async Task<OrderResponse> PlaceOrderAsync(Guid userId, CreateOrderRequest request, string actor, CancellationToken cancellationToken = default)
    {
        var cartItems = await _cartItemRepository.GetUserCartItemsAsync(userId, cancellationToken);
        if (cartItems.Count == 0)
        {
            throw new InvalidOperationException("Your cart is empty.");
        }

        var order = new Order
        {
            UserId = userId,
            DeliveryAddress = request.DeliveryAddress,
            Status = "Placed",
            CreatedBy = actor
        };

        foreach (var cartItem in cartItems)
        {
            var menuItem = await _menuItemRepository.GetByIdAsync(cartItem.MenuItemId, cancellationToken)
                ?? throw new InvalidOperationException("Menu item not found.");

            if (menuItem.StockQuantity < cartItem.Quantity)
            {
                throw new InvalidOperationException($"Insufficient stock for {menuItem.Name}.");
            }

            menuItem.StockQuantity -= cartItem.Quantity;
            menuItem.UpdatedAt = DateTime.UtcNow;
            menuItem.UpdatedBy = actor;
            _menuItemRepository.Update(menuItem);

            order.Items.Add(new OrderItem
            {
                MenuItemId = cartItem.MenuItemId,
                Quantity = cartItem.Quantity,
                UnitPrice = menuItem.Price,
                CreatedBy = actor
            });

            order.TotalAmount += menuItem.Price * cartItem.Quantity;
            _cartItemRepository.Delete(cartItem);
        }

        await _orderRepository.AddAsync(order, cancellationToken);
        await _orderRepository.SaveChangesAsync(cancellationToken);

        return new OrderResponse
        {
            Id = order.Id,
            Status = order.Status,
            TotalAmount = order.TotalAmount,
            DeliveryAddress = order.DeliveryAddress,
            CreatedAt = order.CreatedAt,
            Items = order.Items.Select(i => new OrderItemResponse
            {
                MenuItemId = i.MenuItemId,
                Name = cartItems.First(ci => ci.MenuItemId == i.MenuItemId).MenuItem.Name,
                Quantity = i.Quantity,
                UnitPrice = i.UnitPrice
            })
        };
    }

    public async Task<PagedResult<OrderResponse>> GetUserOrdersAsync(Guid userId, PagedRequest request, CancellationToken cancellationToken = default)
    {
        var query = _orderRepository.Query()
            .Include(x => x.Items)
            .ThenInclude(x => x.MenuItem)
            .Where(x => x.UserId == userId && x.IsActive);

        return await BuildPagedOrdersAsync(query, request, cancellationToken);
    }

    public async Task<PagedResult<OrderResponse>> GetAllOrdersAsync(PagedRequest request, CancellationToken cancellationToken = default)
    {
        var query = _orderRepository.Query()
            .Include(x => x.Items)
            .ThenInclude(x => x.MenuItem)
            .Where(x => x.IsActive);

        return await BuildPagedOrdersAsync(query, request, cancellationToken);
    }

    private static async Task<PagedResult<OrderResponse>> BuildPagedOrdersAsync(
        IQueryable<Order> query,
        PagedRequest request,
        CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(request.SearchTerm))
        {
            var search = request.SearchTerm.Trim().ToLower();
            query = query.Where(x => x.DeliveryAddress.ToLower().Contains(search) || x.Status.ToLower().Contains(search));
        }

        query = request.SortBy?.ToLower() switch
        {
            "total" => request.SortDirection.ToLower() == "desc" ? query.OrderByDescending(x => x.TotalAmount) : query.OrderBy(x => x.TotalAmount),
            _ => request.SortDirection.ToLower() == "desc" ? query.OrderByDescending(x => x.CreatedAt) : query.OrderBy(x => x.CreatedAt)
        };

        var totalCount = await query.CountAsync(cancellationToken);
        var entities = await query
            .Skip((request.PageNumber - 1) * request.PageSize)
            .Take(request.PageSize)
            .ToListAsync(cancellationToken);

        var items = entities.Select(x => new OrderResponse
        {
            Id = x.Id,
            Status = x.Status,
            TotalAmount = x.TotalAmount,
            DeliveryAddress = x.DeliveryAddress,
            CreatedAt = x.CreatedAt,
            Items = x.Items.Select(i => new OrderItemResponse
            {
                MenuItemId = i.MenuItemId,
                Name = i.MenuItem.Name,
                Quantity = i.Quantity,
                UnitPrice = i.UnitPrice
            })
        });

        return new PagedResult<OrderResponse>
        {
            Items = items,
            TotalCount = totalCount,
            PageNumber = request.PageNumber,
            PageSize = request.PageSize
        };
    }
}
