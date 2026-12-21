from fastapi import FastAPI

app = FastAPI()

@app.get("/health")
def health_check():
    return {
            "status": "healthy",
            "application": "ProjectHub",
            "version": "1.0.0"
            }

@app.get("/projects")
def get_projects():
    return [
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