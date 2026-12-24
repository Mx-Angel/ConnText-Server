FROM node:24-slim AS build

WORKDIR /app

COPY package*.json ./
COPY src/shared ./src/shared
RUN npm ci

COPY src/system-management/ ./src/system-management/
COPY tsconfig.json .
RUN npm run build-shared
RUN npm run build-system-management && npm prune --omit=dev

FROM node:24-alpine AS development
EXPOSE 4090
WORKDIR /app

COPY package*.json ./
COPY src/shared/package.json src/shared/package.json

COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/src/shared/dist src/shared/
COPY --from=build /app/src/system-management/dist src/system-management/

CMD ["node", "src/system-management/index.js"]
