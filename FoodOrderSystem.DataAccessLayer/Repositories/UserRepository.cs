using FoodOrderSystem.Application.Interfaces.Repositories;
using FoodOrderSystem.Domain.Entities;
using FoodOrderSystem.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace FoodOrderSystem.Infrastructure.Repositories;

public class UserRepository : Repository<User>, IUserRepository
{
    public UserRepository(AppDbContext dbContext) : base(dbContext)
    {
    }

    public Task<User?> GetByEmailAsync(string email, CancellationToken cancellationToken = default)
        => DbSet.FirstOrDefaultAsync(x => x.Email == email, cancellationToken);
}
