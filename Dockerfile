# Multi-stage Dockerfile for Next.js (Next 15) app
# Build stage
# FROM node:22-alpine AS builder
# WORKDIR /app

# # Install pnpm
# RUN npm install -g pnpm@9

# # Copy dependency manifests first for better caching
# COPY package.json pnpm-lock.yaml ./

# # Install dependencies (including dev for build)
# RUN pnpm install --frozen-lockfile

# # Copy the rest of the source
# COPY . .

# # Build Next.js app
# RUN pnpm build

# # Production runtime image
# FROM node:22-alpine AS runner
# WORKDIR /app
# ENV NODE_ENV=production

# # Install pnpm (runtime to use pnpm start)
# RUN npm install -g pnpm@9

# # Copy built assets and installed node_modules from the builder stage
# COPY --from=builder /app .

# # Expose Next.js default port
# EXPOSE 3000

# # Use pnpm start (uses "next start")
# CMD ["pnpm","start"]


# Multi-stage Dockerfile for Next.js (Next 15) app
# ---- Build stage ----
FROM node:22-alpine AS builder
WORKDIR /app

# Faster installs; reproducible
ENV PNPM_HOME=/usr/local/share/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN npm i -g pnpm@9

# Install deps using lockfile
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Copy source and build
COPY . .
# Optional: disable telemetry inside containers
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

# Prune to production dependencies only
RUN pnpm prune --prod

# ---- Runtime stage ----
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# If you run with pnpm, install it (tiny)
ENV PNPM_HOME=/usr/local/share/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN npm i -g pnpm@9

# Copy only what we need to run
COPY --from=builder /app/package.json ./
COPY --from=builder /app/pnpm-lock.yaml ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
# If you have next.config.js / .env.production, copy them too
COPY --from=builder /app/.env.production ./.env.production
COPY --from=builder /app/next.config.ts ./next.config.ts

EXPOSE 3000
CMD ["pnpm", "start"]
