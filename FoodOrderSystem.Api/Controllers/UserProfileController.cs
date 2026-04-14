using FoodOrderSystem.Api.Extensions;
using FoodOrderSystem.Application.DTOs.User;
using FoodOrderSystem.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FoodOrderSystem.Api.Controllers;

[ApiController]
[Route("api/users/profile")]
[Authorize(Roles = "User")]
public class UserProfileController : ControllerBase
{
    private readonly IUserService _userService;

    public UserProfileController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpGet]
    public async Task<IActionResult> Get(CancellationToken cancellationToken)
    {
        var userId = User.GetUserId();
        var profile = await _userService.GetProfileAsync(userId, cancellationToken);
        return profile is null ? NotFound() : Ok(profile);
    }

    [HttpPut]
    public async Task<IActionResult> Update(UpdateUserProfileRequest request, CancellationToken cancellationToken)
    {
        var userId = User.GetUserId();
        var actor = User.GetActor();
        var profile = await _userService.UpdateProfileAsync(userId, request, actor, cancellationToken);
        return profile is null ? NotFound() : Ok(profile);
    }
}
