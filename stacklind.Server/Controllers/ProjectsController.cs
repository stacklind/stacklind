using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using stacklind.Server.Models;
using stacklind.Server.Data;

[ApiController]
[Route("api/[controller]")]
public class ProjectsController : ControllerBase
{
    private readonly AppDbContext _db;

    public ProjectsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<Project>>> GetProjects()
    {
        return await _db.Projects.ToListAsync();
    }

    // New: get single project by url name
    [HttpGet("{urlName}")]
    public async Task<ActionResult<Project>> GetProjectByUrlName(string urlName)
    {
        var project = await _db.Projects.FirstOrDefaultAsync(p => p.UrlName == urlName);
        if (project == null) return NotFound();
        return project;
    }

    [HttpPost]
    [Authorize]
    public async Task<ActionResult<Project>> CreateProject(Project project)
    {
        var baseName = project.UrlName.Trim();

        project.UrlName = baseName;

        _db.Projects.Add(project);
        await _db.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetProjectByUrlName),
            new { urlName = project.UrlName },
            project);
    }
}
