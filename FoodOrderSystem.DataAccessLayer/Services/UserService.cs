using FoodOrderSystem.Application.Common;
using FoodOrderSystem.Application.DTOs.User;
using FoodOrderSystem.Application.Interfaces.Repositories;
using FoodOrderSystem.Application.Interfaces.Services;
using Microsoft.EntityFrameworkCore;

namespace FoodOrderSystem.Infrastructure.Services;

public class UserService : IUserService
{
    private readonly IUserRepository _userRepository;

    public UserService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<PagedResult<UserResponse>> GetAllUsersAsync(PagedRequest request, CancellationToken cancellationToken = default)
    {
        var query = _userRepository.Query().Where(x => x.IsActive);

        if (!string.IsNullOrWhiteSpace(request.SearchTerm))
        {
            var search = request.SearchTerm.Trim().ToLower();
            query = query.Where(x => x.FullName.ToLower().Contains(search) || x.Email.ToLower().Contains(search));
        }

        query = request.SortBy?.ToLower() switch
        {
            "fullname" => request.SortDirection.ToLower() == "desc" ? query.OrderByDescending(x => x.FullName) : query.OrderBy(x => x.FullName),
            "email" => request.SortDirection.ToLower() == "desc" ? query.OrderByDescending(x => x.Email) : query.OrderBy(x => x.Email),
            _ => request.SortDirection.ToLower() == "desc" ? query.OrderByDescending(x => x.CreatedAt) : query.OrderBy(x => x.CreatedAt)
        };

        var totalCount = await query.CountAsync(cancellationToken);
        var users = await query
            .Skip((request.PageNumber - 1) * request.PageSize)
            .Take(request.PageSize)
            .Select(x => new UserResponse
            {
                Id = x.Id,
                FullName = x.FullName,
                Email = x.Email,
                PhoneNumber = x.PhoneNumber,
                Role = x.Role.ToString(),
                IsActive = x.IsActive,
                CreatedAt = x.CreatedAt
            })
            .ToListAsync(cancellationToken);

        return new PagedResult<UserResponse>
        {
            Items = users,
            TotalCount = totalCount,
            PageNumber = request.PageNumber,
            PageSize = request.PageSize
        };
    }

    public async Task<UserProfileResponse?> GetProfileAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        var user = await _userRepository.GetByIdAsync(userId, cancellationToken);
        if (user is null || !user.IsActive)
        {
            return null;
        }

        return ToUserProfileResponse(user);
    }

    public async Task<UserProfileResponse?> UpdateProfileAsync(Guid userId, UpdateUserProfileRequest request, string actor, CancellationToken cancellationToken = default)
    {
        var user = await _userRepository.GetByIdAsync(userId, cancellationToken);
        if (user is null || !user.IsActive)
        {
            return null;
        }

        user.FullName = request.FullName.Trim();
        user.PhoneNumber = request.PhoneNumber.Trim();
        user.Address = request.Address.Trim();
        user.ProfileImageUrl = request.ProfileImageUrl;
        user.Gender = request.Gender;
        user.Interests = string.Join(',', request.Interests);
        user.PreferredContactMethod = request.PreferredContactMethod;
        user.Notes = request.Notes;
        user.UpdatedAt = DateTime.UtcNow;
        user.UpdatedBy = actor;

        _userRepository.Update(user);
        await _userRepository.SaveChangesAsync(cancellationToken);

        return ToUserProfileResponse(user);
    }

    private static UserProfileResponse ToUserProfileResponse(Domain.Entities.User user)
    {
        return new UserProfileResponse
        {
            Id = user.Id,
            FullName = user.FullName,
            Email = user.Email,
            PhoneNumber = user.PhoneNumber,
            Address = user.Address,
            ProfileImageUrl = user.ProfileImageUrl,
            Gender = user.Gender,
            Interests = string.IsNullOrWhiteSpace(user.Interests)
                ? Enumerable.Empty<string>()
                : user.Interests.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries),
            PreferredContactMethod = user.PreferredContactMethod,
            Notes = user.Notes
        };
    }
}
