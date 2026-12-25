function ProjectCard({ project }) {
    return (
        <div className="project-card">
            <h3>{project.name}</h3>
            <span
                className="status-badge"
                data-status={project.status}
            >
                {project.status}
            </span>

            <div className="progress-container">

                <div className="progress-label">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                </div>

                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${project.progress}%` }}
                    />
                </div>

            </div>

        </div>
    )
}

export default ProjectCard
