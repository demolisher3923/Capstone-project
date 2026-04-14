using System.Text.RegularExpressions;
using FoodOrderSystem.Application.DTOs.Auth;
using FoodOrderSystem.Application.Interfaces.Services;
using Microsoft.AspNetCore.Mvc;

namespace FoodOrderSystem.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private static readonly Regex PasswordRegex = new(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$", RegexOptions.Compiled);
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register(RegisterRequest request, CancellationToken cancellationToken)
    {
        if (!PasswordRegex.IsMatch(request.Password))
        {
            return BadRequest("Password must have at least 8 characters and include uppercase, lowercase, number, and special character.");
        }

        var response = await _authService.RegisterAsync(request, cancellationToken);
        return Ok(response);
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest request, CancellationToken cancellationToken)
    {
        var response = await _authService.LoginAsync(request, cancellationToken);
        return Ok(response);
    }
}
