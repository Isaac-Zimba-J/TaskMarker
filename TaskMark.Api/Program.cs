using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;
using TaskMark.Api.Data;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// enables cors toexterrnal sites
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        policy => policy
             .WithOrigins("http://localhost:4200")
            .AllowAnyHeader()
            .AllowAnyMethod());
});

// add database connection here 
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
if (string.IsNullOrEmpty(connectionString))
    throw new Exception("Connection string is invalid.");

builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    options.UseNpgsql(connectionString);
});


var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}




// Configure the HTTP request pipeline

app.UseCors("AllowAngular");

app.UseAuthorization();

app.MapControllers();


app.Run();