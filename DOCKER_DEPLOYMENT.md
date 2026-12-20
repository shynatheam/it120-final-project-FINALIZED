# EDISON Docker Deployment (Supabase Cloud)

This deployment keeps EDISON's existing Vue 3 + Vite frontend and its hosted Supabase authentication/database. Docker runs two integrated services:

1. `edison-web`: builds the Vue application and serves the production files with Nginx.
2. `gateway`: Caddy reverse-proxies browser traffic to `edison-web` and persists its operational data/configuration in named Docker volumes.

Supabase remains an external managed service; it is not a Docker container and its PostgreSQL storage is not persisted in the local Docker volumes.

## Prerequisites

- Docker Desktop with Docker Compose v2
- A Supabase project URL
- The Supabase publishable key (or legacy anon key)

## Configure environment variables

In the project root, create `.env` from the example:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY`.

Only use the Supabase publishable/anon key in the browser application. Never use a `service_role` or secret key in a `VITE_` variable; Vite embeds `VITE_` values in client-side files.

## Build and start

```powershell
docker compose up --build -d
```

Open http://localhost:8080.

## Verify services and image

```powershell
docker compose ps
docker images
docker compose logs
docker compose logs gateway
docker compose logs edison-web
```

## Demonstrate container lifecycle

```powershell
docker compose stop
docker compose start
docker compose restart
docker compose ps -a
docker compose down
```

To remove the containers and network but retain the named Caddy volumes, use `docker compose down`.
To also remove the named volumes, use `docker compose down -v`. Do not use `-v` unless you intend to delete the persisted Caddy data/configuration.

## Rebuild after changing frontend code or Supabase settings

Vite embeds `VITE_*` variables at build time, so rebuild the image after changing source code or `.env` values:

```powershell
docker compose up --build -d
```

## Architecture and limitations

Browser -> Caddy gateway container -> EDISON Nginx web container -> Supabase Cloud (Auth and PostgreSQL API).

The two Compose services are the application web server and its reverse-proxy gateway. Supabase remains hosted outside Docker. The course brief recommends a web-application-plus-database container arrangement; confirm with the instructor that an integrated reverse-proxy service is acceptable when retaining Supabase Cloud. If a local database container is explicitly required, the architecture must change and the app's Supabase dependency cannot simply point at a plain PostgreSQL container.
