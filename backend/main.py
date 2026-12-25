from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

projects = [
    {
        "id": 1,
        "name": "ProjectHub",
        "status": "In Progress",
        "progress": 45
    },
    {
        "id": 2,
        "name": "Expense Tracker",
        "status": "Completed",
        "progress": 100
    },
    {
        "id": 3,
        "name": "Coast Check",
        "status": "In Progress",
        "progress": 75
    },
    {
        "id": 4,
        "name": "Inventory Management",
        "status": "Not Started",
        "progress": 0
    }
]

@app.get("/health")
def health_check():
    return {
            "status": "healthy",
            "application": "ProjectHub",
            "version": "1.0.0"
            }

@app.get("/projects")
def get_projects():
    return projects

@app.get("/projects/{project_id}")
def get_project(project_id: int):
    for project in projects:
        if project["id"] == project_id:
            return project
    raise HTTPException(status_code=404, detail=f"project with id {project_id} not found")