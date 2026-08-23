FROM node:25-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY prisma ./prisma
COPY prisma.config.ts ./

RUN DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy" \
    npx prisma generate

COPY tsconfig*.json ./
COPY nest-cli.json ./

COPY src ./src

RUN npm run build

# -------------------#
#  Production.        #

FROM node:25-alpine AS production
WORKDIR /app

ENV NODE_ENV=production
COPY package*.json ./

RUN npm ci --omit=dev

COPY --from=builder /app/dist  ./dist
COPY --from=builder /app/src/generated/prisma ./src/generated/prisma
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma.config.ts ./prisma.config.ts

CMD [ "node","dist/main.js" ]
