using FoodOrderSystem.Domain.Common;

namespace FoodOrderSystem.Application.Interfaces.Repositories;

public interface IRepository<T> where T : BaseEntity
{
    Task<T?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task AddAsync(T entity, CancellationToken cancellationToken = default);
    void Update(T entity);
    void Delete(T entity);
    IQueryable<T> Query();
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
