import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_root_healthcheck():
    r = client.get("/")
    assert r.status_code == 200
    assert r.json()["message"] == "API online"

def test_create_task():
    payload = {"titulo": "Estudar FastAPI", "descricao": "Ler docs", "status": "pendente"}
    r = client.post("/tasks/", json=payload)
    assert r.status_code == 201
    body = r.json()
    assert body["id"] > 0
    assert body["titulo"] == payload["titulo"]

def test_list_tasks():
    r = client.get("/tasks/")
    assert r.status_code == 200
    assert isinstance(r.json(), list)

def test_update_task():
    create = client.post("/tasks/", json={"titulo": "Fazer almoço"}).json()
    task_id = create["id"]
    r = client.put(f"/tasks/{task_id}", json={"status": "concluida"})
    assert r.status_code == 200
    assert r.json()["status"] == "concluida"

def test_delete_task():
    create = client.post("/tasks/", json={"titulo": "Apagar depois"}).json()
    task_id = create["id"]
    r = client.delete(f"/tasks/{task_id}")
    assert r.status_code == 204
    r2 = client.delete(f"/tasks/{task_id}")
    assert r2.status_code == 404
