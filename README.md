# Template NestJS + Bun + Hexagonal

Proyecto base con NestJS sobre Bun, arquitectura hexagonal, TypeORM y PostgreSQL usando Fastify.

## Requisitos
- Bun >= 1.1
- Docker (opcional, para levantar app + DB)

## Estructura (hexagonal)
- `src/users/domain`: entidades y puertos
- `src/users/application`: casos de uso
- `src/users/infrastructure`: adaptadores (HTTP/TypeORM)

## Variables de entorno
Copia `.env.example` a `.env` y ajusta valores si es necesario.

## Ejecutar en local (Bun)
```bash
bun install
bun run start:dev
```

## Ejecutar con Docker
```bash
docker compose up --build
```

## Endpoint base
Crear usuario:
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","name":"Ada Lovelace"}'
```
