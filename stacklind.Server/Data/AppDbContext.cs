using Microsoft.EntityFrameworkCore;
using stacklind.Server.Models;

namespace stacklind.Server.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Project> Projects => Set<Project>();
        public DbSet<BlogPost> BlogPosts => Set<BlogPost>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Ensure UrlName is indexed and unique
            modelBuilder.Entity<Project>()
                .HasIndex(p => p.UrlName)
                .IsUnique();

            // Ensure Slug is indexed and unique
            modelBuilder.Entity<BlogPost>()
                .HasIndex(b => b.Slug)
                .IsUnique();
        }
    }
}
