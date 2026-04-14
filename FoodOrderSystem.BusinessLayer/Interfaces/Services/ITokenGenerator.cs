using FoodOrderSystem.Domain.Entities;

namespace FoodOrderSystem.Application.Interfaces.Services;

public interface ITokenGenerator
{
    string GenerateToken(User user, out DateTime expiresAt);
}
