FROM node:24-slim AS build

WORKDIR /app

COPY package*.json ./
COPY src/shared ./src/shared
RUN npm ci

COPY src/rtc/ ./src/rtc/
COPY tsconfig.json .
RUN npm run build-shared
RUN npm run build-rtc && npm prune --omit=dev

FROM node:24-alpine AS development
EXPOSE 4060
WORKDIR /app
COPY .env ./

COPY package*.json ./
COPY src/shared/package.json src/shared/package.json

COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/src/shared/dist src/shared/
COPY --from=build /app/src/rtc/dist src/rtc/

CMD ["node", "src/rtc/index.js"]