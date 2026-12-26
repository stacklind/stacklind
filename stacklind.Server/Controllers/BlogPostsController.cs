using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using stacklind.Server.Data;
using stacklind.Server.Models;

[ApiController]
[Route("api/[controller]")]
public class BlogPostsController : ControllerBase
{
    private readonly AppDbContext _db;

    public BlogPostsController(AppDbContext db)
    {
        _db = db;
    }

    // GET: /api/blogposts
    [HttpGet]
    public async Task<ActionResult<List<BlogPost>>> GetBlogPosts()
    {
        var posts = await _db.BlogPosts
            .OrderByDescending(b => b.CreatedAt)
            .ToListAsync();
        return posts;
    }

    // GET: /api/blogposts/{slug}
    [HttpGet("{slug}")]
    public async Task<ActionResult<BlogPost>> GetBySlug(string slug)
    {
        var post = await _db.BlogPosts.FirstOrDefaultAsync(b => b.Slug == slug);
        if (post == null) return NotFound();
        return post;
    }

    // POST: /api/blogposts
    [HttpPost]
    [Authorize]
    public async Task<ActionResult<BlogPost>> CreateBlogPost(BlogPost blogPost)
    {
        if (string.IsNullOrWhiteSpace(blogPost.Slug))
        {
            return BadRequest(new { error = "Slug is required." });
        }

        // Check for slug conflict
        var exists = await _db.BlogPosts.AnyAsync(b => b.Slug == blogPost.Slug);
        if (exists)
        {
            return Conflict(new { error = "Slug already exists." });
        }

        blogPost.CreatedAt = DateTime.UtcNow;

        _db.BlogPosts.Add(blogPost);
        await _db.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetBySlug),
            new { slug = blogPost.Slug },
            blogPost
        );
    }
}
