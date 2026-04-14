# FoodNest Full Stack Project

Online food ordering system built with Angular 21 (frontend) and .NET 10 Web API (backend), using SQL Server in Docker.

## Stack

- Frontend: Angular 21 + Angular Material
- Backend: ASP.NET Core Web API (.NET 10)
- Database: SQL Server 2022 (Docker)
- ORM: EF Core Code First
- Auth: JWT + Role Based Access (Admin, User)

## Run Project

1. Start SQL Server container

```bash
cd "/Users/ajay/Projects/Capstone project"
docker compose up -d
```

2. Run backend API

```bash
dotnet run --project FoodOrderSystem.Api
```

3. Run frontend app (new terminal)

```bash
cd "/Users/ajay/Projects/Capstone project/food-order-client"
npm install
npm start
```

- Frontend URL: http://localhost:4200
- Backend URL: http://localhost:5125

## Seeded Accounts

- Admin:
  - Email: admin@foodorder.local
  - Password: Admin@123
- User:
  - Email: user@foodorder.local
  - Password: User@123

## Docker Database Config

- SQL Server port: 14333
- Connection string configured in:
  - FoodOrderSystem.Api/appsettings.json
  - FoodOrderSystem.Api/appsettings.Development.json

## Key Features Implemented

- Landing page and route-based navigation
- Register and login with validation and JWT auth
- Role-based access for Admin and User
- Menu listing and add to cart flow
- Place order from cart
- Admin menu management (create, edit, delete)
- Admin users list
- Admin orders list
- Pagination, sorting, searching in list tables
- Three tier backend architecture
- Base audit fields and Guid primary keys on entities

## Migrations

- Initial schema migration
- Decimal precision migration

Apply migrations manually if needed:

```bash
dotnet ef database update -p FoodOrderSystem.DataAccessLayer/FoodOrderSystem.DataAccessLayer.csproj -s FoodOrderSystem.Api/FoodOrderSystem.Api.csproj
```
