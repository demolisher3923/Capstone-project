using FoodOrderSystem.Domain.Entities;

namespace FoodOrderSystem.Application.Interfaces.Repositories;

public interface IOrderRepository : IRepository<Order>
{
    Task<List<Order>> GetUserOrdersAsync(Guid userId, CancellationToken cancellationToken = default);
}
