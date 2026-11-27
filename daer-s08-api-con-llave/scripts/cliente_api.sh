#!/usr/bin/bash

set -euo pipefail

BASE_URL="${1:-http://127.0.0.1:8000}"
TOKEN="admin-token-de-laboratorio-0000000000001"
AUTH_HEADER="Authorization: Token ${TOKEN}"

response_file=$(mktemp)
trap 'rm -f "$response_file"' EXIT

nombre="Producto cliente API $(date +%s)"
crear_json=$(
    cat <<JSON
{
  "nombre": "${nombre}",
  "categoria": 1,
  "precio": "2.50",
  "stock": 5,
  "descripcion": "Creado desde el cliente Bash."
}
JSON
)

codigo_crear=$(curl -sS -o "$response_file" -w '%{http_code}' \
    -H "$AUTH_HEADER" \
    -H 'Content-Type: application/json' \
    -d "$crear_json" \
    "${BASE_URL}/api/productos/")

if [[ "$codigo_crear" != "201" ]]; then
    echo "CREAR: ${codigo_crear}"
    cat "$response_file"
    exit 1
fi

id=$(python3 -c 'import json, sys; print(json.load(open(sys.argv[1]))["id"])' "$response_file")

echo "CREAR: ${codigo_crear}"
echo "ID: ${id}"

codigo_modificar=$(curl -sS -o "$response_file" -w '%{http_code}' \
    -X PATCH \
    -H "$AUTH_HEADER" \
    -H 'Content-Type: application/json' \
    -d '{"stock":9}' \
    "${BASE_URL}/api/productos/${id}/")

echo "MODIFICAR: ${codigo_modificar}"

codigo_consultar=$(curl -sS -o "$response_file" -w '%{http_code}' \
    -H "$AUTH_HEADER" \
    "${BASE_URL}/api/productos/${id}/")

stock=$(python3 -c 'import json, sys; print(json.load(open(sys.argv[1]))["stock"])' "$response_file")
echo "CONSULTAR: ${codigo_consultar}"
echo "STOCK: ${stock}"

codigo_borrar=$(curl -sS -o "$response_file" -w '%{http_code}' \
    -X DELETE \
    -H "$AUTH_HEADER" \
    "${BASE_URL}/api/productos/${id}/")

echo "BORRAR: ${codigo_borrar}"

codigo_post_borrado=$(curl -sS -o "$response_file" -w '%{http_code}' \
    -H "$AUTH_HEADER" \
    "${BASE_URL}/api/productos/${id}/")

echo "CONSULTAR DESPUES DE BORRAR: ${codigo_post_borrado}"
