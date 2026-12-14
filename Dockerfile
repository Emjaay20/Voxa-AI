FROM node:22-bookworm-slim

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
WORKDIR /app

# The Next.js build needs dev dependencies and AetherHost's runtime-provided
# NEXT_PUBLIC_* settings. Install dependencies here, then build on startup.
COPY package.json package-lock.json ./
RUN npm ci --include=dev --no-audit --no-fund && chown -R node:node /app
COPY --chown=node:node . .
USER node
EXPOSE 3000
CMD ["sh", "-c", "npm run build && exec npm run start -- --hostname 0.0.0.0"]
