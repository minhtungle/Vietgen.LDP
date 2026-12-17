# Giai đoạn 1: build Next.js (static export -> thư mục out/)
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund

COPY next.config.mjs tsconfig.json ./
COPY src ./src
COPY public ./public
# Cùng origin với API nên không cần NEXT_PUBLIC_API_URL (mặc định gọi /api/register)
RUN npm run build

# Giai đoạn 2: chỉ mang theo bản build và server Node
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY server/package.json server/package-lock.json ./server/
RUN cd server && npm ci --omit=dev --no-audit --no-fund && npm cache clean --force

COPY server ./server
COPY --from=build /app/out ./out

EXPOSE 3101
CMD ["node", "server/index.js"]
