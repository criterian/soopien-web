# ── Soopien Website (Next.js standalone) — Coolify deploy ──
# Standalone single-app repo. Coolify: Build pack = Dockerfile, Base dir /, Port 3002.
FROM node:20-slim AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

FROM deps AS build
COPY . .
# Baked into the client bundle at build time — point at the public API URL.
ARG NEXT_PUBLIC_API_URL
RUN pnpm build

FROM base AS runtime
ENV NODE_ENV=production
# Next standalone server.js honors PORT/HOSTNAME (the package.json -p flag does not apply here).
ENV PORT=3002
ENV HOSTNAME=0.0.0.0
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
EXPOSE 3002
CMD ["node", "server.js"]
