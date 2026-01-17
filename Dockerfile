FROM oven/bun:1.1.29 AS build
WORKDIR /app

COPY package.json bun.lockb* ./
RUN bun install

COPY tsconfig.json tsconfig.build.json nest-cli.json ./
COPY src ./src

RUN bun run build

FROM oven/bun:1.1.29 AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./

EXPOSE 3000
CMD ["bun", "run", "start:prod"]
