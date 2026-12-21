from fastapi import FastAPI, HTTPException

app = FastAPI()

projects = [
    {
        "id": 1,
        "name": "ProjectHub",
        "status": "In Progress",
        "progress": 25
    },
    {
        "id": 2,
        "name": "Expense Tracker",
        "status": "Completed",
        "progress": 100
    }
]

@app.get("/health")
def health_check():
    return {
            "status": "healthy",
            "application": "ProjectHub",
            "version": "1.0.0"
            }

@app.get("/projects/{project_id}")
def get_project(project_id: int):
    for project in projects:
        if project["id"] == project_id:
            return project
    raise HTTPException(status_code=404, detail=f"project with id {project_id} not found")