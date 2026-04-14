using FoodOrderSystem.Application.Interfaces.Repositories;
using FoodOrderSystem.Domain.Entities;
using FoodOrderSystem.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace FoodOrderSystem.Infrastructure.Repositories;

public class OrderRepository : Repository<Order>, IOrderRepository
{
    public OrderRepository(AppDbContext dbContext) : base(dbContext)
    {
    }

    public Task<List<Order>> GetUserOrdersAsync(Guid userId, CancellationToken cancellationToken = default)
        => DbSet
            .Include(x => x.Items)
            .ThenInclude(x => x.MenuItem)
            .Where(x => x.UserId == userId && x.IsActive)
            .OrderByDescending(x => x.CreatedAt)
            .ToListAsync(cancellationToken);
}
