function ProjectCard({ project }) {
    return (
        <div>
            <h3>{project.name}</h3>
            <p>Project ID: {project.id}</p>
            <p>Status: {project.status}</p>
            <p>Progress: {project.progress}%</p>
        </div>
    )
}

export default ProjectCard
