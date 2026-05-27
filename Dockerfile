FROM node:22-slim

# Enable corepack so pnpm is available at the pinned version
RUN corepack enable && corepack prepare pnpm@10.33.0 --activate

WORKDIR /app

# Copy manifests first so dependency layer is cached separately from source
COPY package.json pnpm-lock.yaml ./

# Install all deps (including devDependencies needed for the build)
RUN pnpm install --frozen-lockfile

# Copy the rest of the source
COPY . .

# Compile TypeScript → dist/
RUN pnpm build

# Remove dev dependencies to slim down the final image
RUN pnpm prune --prod

EXPOSE 3000

# TypeORM with synchronize:true handles schema on first connect — no migrations needed
CMD ["node", "dist/index.js"]
