# desafio-dev-fullstack

Aplicação To-do (FastAPI + React) com Docker, seguindo os requisitos do desafio.

## Como rodar
```bash
docker-compose up --build
```

- Frontend: http://localhost:5173
- API (Swagger): http://localhost:8000/docs

## Como rodar os testes
**Opção 1: Usando o script**
```bash
./run-tests.sh
```

**Opção 2: Manualmente**
```bash
docker exec desafio-backend sh -c "cd /app && python -m pytest tests/ -v"
```

**Resultados esperados:**
- ✅ test_root_healthcheck - Testa o endpoint de health check
- ✅ test_create_task - Testa criação de tarefas
- ✅ test_list_tasks - Testa listagem de tarefas
- ✅ test_update_task - Testa atualização de tarefas
- ✅ test_delete_task - Testa deleção de tarefas

## Tecnologias
- Backend: FastAPI, SQLAlchemy, SQLite, Pytest
- Frontend: React (Vite), Axios, Bootstrap 5
- Docker + Docker Compose

## Endpoints
- GET /tasks/
- POST /tasks/
- PUT /tasks/{id}
- DELETE /tasks/{id}

## Decisões técnicas
- **SQLite** para persistência simples e portátil.
- **SQLAlchemy 2.x** para ORM e migração futura (há `alembic` no requirements caso deseje evoluir).
- **CORS** restrito ao `localhost:5173` (pode ajustar em produção).
- **Vite** pela rapidez no DX do React e fácil containerização.
- **Testes** de criação, listagem, atualização, deleção e healthcheck.
