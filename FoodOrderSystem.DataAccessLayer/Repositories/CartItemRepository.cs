using FoodOrderSystem.Application.Interfaces.Repositories;
using FoodOrderSystem.Domain.Entities;
using FoodOrderSystem.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace FoodOrderSystem.Infrastructure.Repositories;

public class CartItemRepository : Repository<CartItem>, ICartItemRepository
{
    public CartItemRepository(AppDbContext dbContext) : base(dbContext)
    {
    }

    public Task<List<CartItem>> GetUserCartItemsAsync(Guid userId, CancellationToken cancellationToken = default)
        => DbSet
            .Include(x => x.MenuItem)
            .Where(x => x.UserId == userId && x.IsActive)
            .ToListAsync(cancellationToken);

    public Task<CartItem?> GetByUserAndMenuItemAsync(Guid userId, Guid menuItemId, CancellationToken cancellationToken = default)
        => DbSet.FirstOrDefaultAsync(x => x.UserId == userId && x.MenuItemId == menuItemId && x.IsActive, cancellationToken);
}
