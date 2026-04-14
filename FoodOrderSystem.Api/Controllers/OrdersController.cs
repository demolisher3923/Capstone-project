using FoodOrderSystem.Api.Extensions;
using FoodOrderSystem.Application.Common;
using FoodOrderSystem.Application.DTOs.Order;
using FoodOrderSystem.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FoodOrderSystem.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "User")]
public class OrdersController : ControllerBase
{
    private readonly IOrderService _orderService;

    public OrdersController(IOrderService orderService)
    {
        _orderService = orderService;
    }

    [HttpPost]
    public async Task<IActionResult> PlaceOrder(CreateOrderRequest request, CancellationToken cancellationToken)
    {
        var userId = User.GetUserId();
        var actor = User.GetActor();
        var response = await _orderService.PlaceOrderAsync(userId, request, actor, cancellationToken);
        return Ok(response);
    }

    [HttpGet("my")]
    public async Task<IActionResult> GetMyOrders([FromQuery] PagedRequest request, CancellationToken cancellationToken)
    {
        var userId = User.GetUserId();
        var response = await _orderService.GetUserOrdersAsync(userId, request, cancellationToken);
        return Ok(response);
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll([FromQuery] PagedRequest request, CancellationToken cancellationToken)
    {
        var response = await _orderService.GetAllOrdersAsync(request, cancellationToken);
        return Ok(response);
    }
}
