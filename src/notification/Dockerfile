FROM node:24-slim AS build

WORKDIR /app

COPY package*.json ./
COPY src/shared ./src/shared
RUN npm ci

COPY src/notification/ ./src/notification/
COPY tsconfig.json .
RUN npm run build-shared
RUN npm run build-notification && npm prune --omit=dev

FROM node:24-alpine AS development
EXPOSE 4050
WORKDIR /app
COPY .env ./

COPY package*.json ./
COPY src/shared/package.json src/shared/package.json

COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/src/shared/dist src/shared/
COPY --from=build /app/src/notification/dist src/notification/

CMD ["node", "src/notification/index.js"]