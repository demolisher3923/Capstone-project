using FoodOrderSystem.Api.Extensions;
using FoodOrderSystem.Application.DTOs.Cart;
using FoodOrderSystem.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FoodOrderSystem.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "User")]
public class CartController : ControllerBase
{
    private readonly ICartService _cartService;

    public CartController(ICartService cartService)
    {
        _cartService = cartService;
    }

    [HttpGet]
    public async Task<IActionResult> Get(CancellationToken cancellationToken)
    {
        var userId = User.GetUserId();
        var result = await _cartService.GetUserCartAsync(userId, cancellationToken);
        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> Add(AddToCartRequest request, CancellationToken cancellationToken)
    {
        var userId = User.GetUserId();
        var actor = User.GetActor();
        await _cartService.AddToCartAsync(userId, request, actor, cancellationToken);
        return NoContent();
    }

    [HttpDelete("{cartItemId:guid}")]
    public async Task<IActionResult> Remove(Guid cartItemId, CancellationToken cancellationToken)
    {
        var userId = User.GetUserId();
        await _cartService.RemoveFromCartAsync(userId, cartItemId, cancellationToken);
        return NoContent();
    }

    [HttpDelete("clear")]
    public async Task<IActionResult> Clear(CancellationToken cancellationToken)
    {
        var userId = User.GetUserId();
        await _cartService.ClearCartAsync(userId, cancellationToken);
        return NoContent();
    }
}
