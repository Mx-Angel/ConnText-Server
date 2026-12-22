FROM node:24-slim AS build

WORKDIR /app

COPY package*.json /app
COPY src/shared /app/src/shared
RUN npm ci

COPY src/audit/ /app/src/audit/
COPY tsconfig.json /app
RUN npm run build-shared
RUN npm run build-audit

FROM node:24-alpine AS development
EXPOSE 4000
WORKDIR /app
COPY .env ./

COPY package*.json ./
COPY src/shared/package.json src/shared/package.json
RUN npm ci --omit=dev

COPY --from=build /app/src/shared/dist src/shared/
COPY --from=build /app/src/audit/dist src/audit/

CMD ["node", "src/audit/index.js"]