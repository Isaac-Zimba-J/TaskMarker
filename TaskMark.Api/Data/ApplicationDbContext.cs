using System;
using System.Data.Common;
using Microsoft.EntityFrameworkCore;
using TaskMark.Api.Models;
using TaskStatus = TaskMark.Api.Enums.TaskStatus;


namespace TaskMark.Api.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {

    }
    public DbSet<TaskItem> Tasks { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<TaskItem>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Title).IsRequired().HasMaxLength(200);
            entity.Property(e => e.AssignedUser).IsRequired().HasMaxLength(100);
            entity.Property(e => e.Category).IsRequired().HasMaxLength(100);
            entity.Property(e => e.CategoryColor).IsRequired().HasMaxLength(7);
            entity.Property(e => e.Status).IsRequired();
            entity.Property(e => e.CreatedAt).IsRequired();
        });

        // Seed some initial data
        modelBuilder.Entity<TaskItem>().HasData(
        new TaskItem
        {
            Id = 1,
            Title = "Setup project structure",
            AssignedUser = "John Doe",
            Category = "Development",
            CategoryColor = "#3B82F6",
            Status = TaskStatus.Done,

            CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
        },
        new TaskItem
        {
            Id = 2,
            Title = "Create API endpoints",
            AssignedUser = "Jane Smith",
            Category = "Development",
            CategoryColor = "#3B82F6",
            Status = TaskStatus.InProgress,
            CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
        },
        new TaskItem
        {
            Id = 3,
            Title = "Design UI mockups",
            AssignedUser = "Mike Johnson",
            Category = "Design",
            CategoryColor = "#EC4899",
            Status = TaskStatus.Pending,
            CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
        }
    );

    }
}

