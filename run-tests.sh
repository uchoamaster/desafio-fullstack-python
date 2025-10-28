#!/bin/bash

echo "🧪 Executando testes do backend..."
echo ""

docker exec desafio-backend sh -c "cd /app && python -m pytest tests/ -v --tb=short"

echo ""
echo "✅ Testes concluídos!"
