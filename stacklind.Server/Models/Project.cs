using System;
using System.ComponentModel.DataAnnotations;

namespace stacklind.Server.Models
{
    public class Project
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;
        // URL-friendly name used in client routes (/projects/{urlName})
        [Required]
        [MaxLength(120)]
        public string UrlName { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string? ImageUrl { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
