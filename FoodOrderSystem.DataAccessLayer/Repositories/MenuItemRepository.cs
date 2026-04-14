using FoodOrderSystem.Application.Interfaces.Repositories;
using FoodOrderSystem.Domain.Entities;
using FoodOrderSystem.Infrastructure.Persistence;

namespace FoodOrderSystem.Infrastructure.Repositories;

public class MenuItemRepository : Repository<MenuItem>, IMenuItemRepository
{
    public MenuItemRepository(AppDbContext dbContext) : base(dbContext)
    {
    }
}
