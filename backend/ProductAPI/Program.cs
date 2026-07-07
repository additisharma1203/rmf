using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Configuration;
using ProductAPI.Data;
using ProductAPI.Repositories;
using ProductAPI.Services;
using ProductAPI.Models;
using System.Threading.Tasks;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Configure CORS to allow frontend connections
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://localhost:3001", "http://localhost:3002")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// Configure PostgreSQL DbContext
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(connectionString));

// Dependency Injection
builder.Services.AddScoped<IProductRepository, ProductRepository>();
builder.Services.AddScoped<IProductService, ProductService>();

builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("AllowFrontend");

app.UseAuthorization();
app.MapControllers();

// Auto-create database and seed initial data
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await context.Database.EnsureCreatedAsync();

    // Seed data if empty
    if (!context.Products.Any())
    {
        context.Products.AddRange(
            new Product { Id = Guid.NewGuid(), Name = "Wireless Mouse", Description = "Ergonomic 2.4GHz wireless mouse", Price = 25.99m, SKU = "MS-WRL-01" },
            new Product { Id = Guid.NewGuid(), Name = "Mechanical Keyboard", Description = "Cherry MX Blue clicky mechanical keyboard", Price = 89.99m, SKU = "KB-MECH-02" },
            new Product { Id = Guid.NewGuid(), Name = "UltraWide Monitor", Description = "34 inch IPS 144Hz curved monitor", Price = 449.99m, SKU = "MN-UW-03" },
            new Product { Id = Guid.NewGuid(), Name = "Noise Cancelling Headphones", Description = "Active noise cancelling over-ear headphones", Price = 199.99m, SKU = "HP-ANC-04" }
        );
        await context.SaveChangesAsync();
    }
}

app.Run();
