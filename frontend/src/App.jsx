import './App.css'
import { useState } from 'react'
import ProjectCard from './components/ProjectCard'
import Sidebar from './components/SideBar'

// Dashboard component for managing and displaying projects
function Dashboard() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function loadProjects() {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('http://localhost:8000/projects')
      if (!response.ok){
        throw new Error('Failed to fetch projects')
      }
      //added check for response status and error handling here
      const data = await response.json()
      setProjects(data)
    } catch (err) {
      setError("Unable to load projects. Please try again later.")
      //log the error for debugging purposes
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>Manage your projects and track your progress.</p>
      <button 
        className="primary-button" 
        onClick={loadProjects} 
        disabled={loading}
      >
        {loading ? 'Loading...' : 'Load projects'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <p>Total Projects: {projects.length}</p>
      <div className="projects-grid">
        {projects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </div>
  )
}



function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
      <Dashboard />
      </main>
    </div>
  )
}

export default App
