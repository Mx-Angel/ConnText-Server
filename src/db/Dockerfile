FROM node:24-slim AS build

WORKDIR /app

COPY package*.json ./
COPY src/shared ./src/shared
RUN npm ci

COPY src/db/ ./src/db/
COPY tsconfig.json .
RUN npm run build-shared
RUN npm run build-db && npm prune --omit=dev

FROM node:24-alpine AS development
WORKDIR /app

COPY package*.json ./
COPY src/shared/package.json src/shared/package.json

COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/src/shared/dist src/shared/
COPY --from=build /app/src/db/dist src/db/
COPY --from=build /app/src/db/migrations src/db/migrations

CMD [ "node", "src/db/migrate.js" ]
