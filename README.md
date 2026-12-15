# api-demo

API web service en Node.js con Express. Guarda ítems en memoria.

## Endpoints

| Método | Ruta | Respuesta |
| --- | --- | --- |
| `GET` | `/health` | `{ "status": "ok" }` |
| `GET` | `/items` | lista de ítems |
| `POST` | `/items` | crea `{ "name": "..." }` y responde `201` |

`POST /items` sin nombre responde `400`.

## Uso

```bash
npm install
npm start
```

La API escucha en `http://localhost:3000` (o en el puerto de `PORT`).

```bash
curl http://localhost:3000/health
curl http://localhost:3000/items
curl -X POST http://localhost:3000/items \
  -H "content-type: application/json" \
  -d '{"name":"cuaderno"}'
```

## Tests

```bash
npm test
npm run test:e2e
```

Los unitarios cubren el almacén en memoria (`test/unit`). Los e2e levantan la API y llaman a los tres endpoints (`test/e2e`).
