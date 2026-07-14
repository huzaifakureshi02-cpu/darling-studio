# Multi-stage build — keeps the final image small (no devDependencies,
# no build tools) and runs as a non-root user.

FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Run as a non-root user — the 'node' image ships one out of the box.
COPY --from=deps /app/node_modules ./node_modules
COPY src ./src
COPY package.json ./

USER node
EXPOSE 4000

# Health check hits the same endpoint uptime monitoring would use.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "require('http').get('http://localhost:4000/api/health', r => process.exit(r.statusCode < 500 ? 0 : 1)).on('error', () => process.exit(1))"

CMD ["node", "src/index.js"]
