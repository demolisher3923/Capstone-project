using FoodOrderSystem.Application.Common;
using FoodOrderSystem.Application.DTOs.Order;

namespace FoodOrderSystem.Application.Interfaces.Services;

public interface IOrderService
{
    Task<OrderResponse> PlaceOrderAsync(Guid userId, CreateOrderRequest request, string actor, CancellationToken cancellationToken = default);
    Task<PagedResult<OrderResponse>> GetUserOrdersAsync(Guid userId, PagedRequest request, CancellationToken cancellationToken = default);
    Task<PagedResult<OrderResponse>> GetAllOrdersAsync(PagedRequest request, CancellationToken cancellationToken = default);
}
