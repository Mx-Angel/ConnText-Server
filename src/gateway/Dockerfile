FROM node:24-slim AS build

WORKDIR /app

COPY package*.json ./
COPY src/shared ./src/shared
RUN npm ci

COPY src/gateway/ ./src/gateway/
COPY tsconfig.json .
RUN npm run build-shared
RUN npm run build-gateway && npm prune --omit=dev

FROM node:24-alpine AS development
EXPOSE 4020
WORKDIR /app
COPY .env ./

COPY package*.json ./
COPY src/shared/package.json src/shared/package.json

COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/src/shared/dist src/shared/
COPY --from=build /app/src/gateway/dist src/gateway/

CMD ["node", "src/gateway/index.js"]