# ---- STAGE 1: build Vite/React ----
FROM node:20-alpine AS builder
WORKDIR /app

# Installe deps (plus rapide si tu as un package-lock.json)
COPY package*.json ./
RUN npm ci

# Copie le code et build
COPY . .
RUN npm run build

# ---- STAGE 2: Nginx pour servir les fichiers statiques ----
FROM nginx:1.27-alpine
# Nginx conf spéciale SPA (fallback -> /index.html)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copie le build
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK CMD wget -qO- http://127.0.0.1/ || exit 1
