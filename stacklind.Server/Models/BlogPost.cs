using System;
using System.ComponentModel.DataAnnotations;

namespace stacklind.Server.Models
{
    public class BlogPost
    {
        public int Id { get; set; }

        [Required]
        public string Title { get; set; } = string.Empty;

        // URL-friendly slug used in client routes (/blog/{slug})
        [Required]
        [MaxLength(120)]
        public string Slug { get; set; } = string.Empty;

        // Markdown content
        public string? Content { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
