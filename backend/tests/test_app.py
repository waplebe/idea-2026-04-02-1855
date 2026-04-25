import pytest
from fastapi.testclient import TestClient
from app import app

client = TestClient(app)

@pytest.mark.asyncio
async def test_list_tasks():
    response = await client.get("/tasks")
    assert response.status_code == 200
    assert response.json() == [{"id": 1, "title": "Task 1", "description": "Description 1"}]

@pytest.mark.asyncio
async def test_create_task():
    response = await client.post("/tasks", json={"title": "Task 2", "description": "Description 2"})
    assert response.status_code == 201
    assert response.json() == {"id": 2, "title": "Task 2", "description": "Description 2"}

@pytest.mark.asyncio
async def test_read_task():
    response = await client.get("/tasks/1")
    assert response.status_code == 200
    assert response.json() == {"id": 1, "title": "Task 1", "description": "Description 1"}

@pytest.mark.asyncio
async def test_update_task():
    response = await client.put("/tasks/1", json={"title": "Updated Task 1", "description": "Updated Description 1"})
    assert response.status_code == 200
    assert response.json() == {"id": 1, "title": "Updated Task 1", "description": "Updated Description 1"}

@pytest.mark.asyncio
async def test_delete_task():
    response = await client.delete("/tasks/1")
    assert response.status_code == 200
    assert response.json() == {"message": "Task deleted"}