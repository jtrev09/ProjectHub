import './App.css'
import { useState } from 'react'

function Dashboard() {
  const [projects, setProjects] = useState([])
  async function loadProjects() {
    const response = await fetch('http://localhost:8000/projects')
    const data = await response.json()

    setProjects(data)
  }
  return (
    <div>
      <h2>Dashboard</h2>
      <p>Manage your projects and track your progress.</p>
      <button onClick={loadProjects}>Load projects</button>
      <p>Total Projects: {projects.length}</p>
      <div>
        {projects.map(project => (
          <div key={project.id}>
            <h3>{project.name}</h3>
            <p>Status: {project.status}</p>
            <p>Progress: {project.progress}%</p>
          </div>
        ))}
      </div>
    </div>
  )
}



function App() {
  return (
    <div>
      <h1>ProjectHub</h1>
      <Dashboard />
    </div>
  )
}

export default App
