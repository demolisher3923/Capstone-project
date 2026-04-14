using FoodOrderSystem.Application.Common;
using FoodOrderSystem.Application.DTOs.User;

namespace FoodOrderSystem.Application.Interfaces.Services;

public interface IUserService
{
    Task<PagedResult<UserResponse>> GetAllUsersAsync(PagedRequest request, CancellationToken cancellationToken = default);
    Task<UserProfileResponse?> GetProfileAsync(Guid userId, CancellationToken cancellationToken = default);
    Task<UserProfileResponse?> UpdateProfileAsync(Guid userId, UpdateUserProfileRequest request, string actor, CancellationToken cancellationToken = default);
}
