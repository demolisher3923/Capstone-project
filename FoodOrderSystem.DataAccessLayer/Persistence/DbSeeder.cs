using FoodOrderSystem.Domain.Entities;
using FoodOrderSystem.Domain.Enums;
using FoodOrderSystem.Infrastructure.Security;
using Microsoft.EntityFrameworkCore;

namespace FoodOrderSystem.Infrastructure.Persistence;

public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext context)
    {
        await context.Database.MigrateAsync();

        if (!await context.Users.AnyAsync())
        {
            var hasher = new PasswordHasher();
            context.Users.AddRange(
                new User
                {
                    FullName = "System Admin",
                    Email = "admin@foodorder.local",
                    PasswordHash = hasher.Hash("Admin@123"),
                    PhoneNumber = "9999999999",
                    Address = "Admin Office",
                    Gender = "Prefer not to say",
                    Interests = "Management",
                    PreferredContactMethod = "Email",
                    Notes = "Seeded administrator",
                    Role = UserRole.Admin,
                    CreatedBy = "seed"
                },
                new User
                {
                    FullName = "Default User",
                    Email = "user@foodorder.local",
                    PasswordHash = hasher.Hash("User@123"),
                    PhoneNumber = "8888888888",
                    Address = "User Street",
                    Gender = "Prefer not to say",
                    Interests = "Food",
                    PreferredContactMethod = "Email",
                    Notes = "Seeded user",
                    Role = UserRole.User,
                    CreatedBy = "seed"
                });
        }

        if (!await context.MenuItems.AnyAsync())
        {
            context.MenuItems.AddRange(
                new MenuItem
                {
                    Name = "Paneer Wrap",
                    Description = "Fresh paneer with veggies and sauce",
                    Category = "Main Course",
                    Price = 120,
                    StockQuantity = 60,
                    ImageUrl = "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b",
                    CreatedBy = "seed"
                },
                new MenuItem
                {
                    Name = "Veg Burger",
                    Description = "Loaded burger with crispy patty",
                    Category = "Fast Food",
                    Price = 90,
                    StockQuantity = 50,
                    ImageUrl = "https://images.unsplash.com/photo-1550547660-d9450f859349",
                    CreatedBy = "seed"
                },
                new MenuItem
                {
                    Name = "Cold Coffee",
                    Description = "Chilled and creamy coffee",
                    Category = "Beverages",
                    Price = 70,
                    StockQuantity = 100,
                    ImageUrl = "https://images.unsplash.com/photo-1461023058943-07fcbe16d735",
                    CreatedBy = "seed"
                });
        }

        await context.SaveChangesAsync();
    }
}
