import { useEffect, useState } from 'react'
import Project from '../components/Project.jsx'

function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const signal = controller.signal

    async function load() {
      try {
        const response = await fetch('/api/projects', { signal })
        if (!response.ok) throw new Error(response.statusText)
        const data = await response.json()
        setProjects(data)
        setError(null)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load projects')
        }
      } finally {
        if (!signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [])

  if (loading) return <div>Loading projects...</div>
  if (error) return <div role="alert">Error: {error}</div>

  return (
    <section>
      <h1 className="page-title">Projects</h1>

      {projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <div className="projects-list">
          {projects.map(project => <Project key={project.id} project={project} />)}
        </div>
      )}
    </section>
  )
}

export default ProjectsPage
