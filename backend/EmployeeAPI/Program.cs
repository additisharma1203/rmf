using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Configuration;
using EmployeeAPI.Data;
using EmployeeAPI.Repositories;
using EmployeeAPI.Services;
using EmployeeAPI.Models;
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
builder.Services.AddScoped<IEmployeeRepository, EmployeeRepository>();
builder.Services.AddScoped<IEmployeeService, EmployeeService>();

builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("AllowFrontend");

// Disable HTTPS redirection for simpler local testing/deployment if desired, 
// but we can leave it or disable it. We will comment out UseHttpsRedirection or use it safely.
// app.UseHttpsRedirection();

app.UseAuthorization();
app.MapControllers();

// Auto-create database and seed initial data
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await context.Database.EnsureCreatedAsync();

    // Seed data if empty
    if (!context.Employees.Any())
    {
        context.Employees.AddRange(
            new Employee { Id = Guid.NewGuid(), Name = "Alice Johnson", Email = "alice@example.com", Phone = "123-456-7890", Department = "Engineering", Role = "Software Engineer" },
            new Employee { Id = Guid.NewGuid(), Name = "Bob Smith", Email = "bob@example.com", Phone = "234-567-8901", Department = "Product", Role = "Product Manager" },
            new Employee { Id = Guid.NewGuid(), Name = "Charlie Brown", Email = "charlie@example.com", Phone = "345-678-9012", Department = "Design", Role = "UX Designer" },
            new Employee { Id = Guid.NewGuid(), Name = "Diana Prince", Email = "diana@example.com", Phone = "456-789-0123", Department = "Engineering", Role = "QA Engineer" }
        );
        await context.SaveChangesAsync();
    }
}

app.Run();
