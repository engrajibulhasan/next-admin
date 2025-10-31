# Docker & nginx - quick start

This repo contains a Next.js app. The repository includes a multi-stage `Dockerfile` that builds the app with `pnpm` and a `docker-compose.yml` that runs the app plus an `nginx` reverse proxy.

Quick commands (from repo root):

1) Build and run with docker-compose (recommended):

```sh
docker compose up --build
```

This builds the `app` image (Next build) and starts `nginx` on port 80. Open http://localhost.

2) Build the app image only:

```sh
docker build -t fabign-admin-app:latest .
docker run -p 3000:3000 fabign-admin-app:latest
```

Then access the app directly on http://localhost:3000 (if you run the container alone).

Notes and tips:
- The Dockerfile uses `pnpm` for installs. It installs pnpm inside the container so you don't need it locally to build the image.
- `nginx/default.conf` proxies requests from port 80 (host) to the `app` service on 3000.
- If you have environment variables, add them to `docker-compose.yml` or use a `.env` file and map into the `app` service.
