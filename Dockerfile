# syntax=docker/dockerfile:1

# ---------- Étape 1 : dépendances ----------
# Vite 8 exige Node >= 20.19 / 22.12
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# ---------- Étape 2 : build ----------
FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Les variables VITE_* sont injectées dans le bundle AU BUILD (pas au runtime)
ARG VITE_API_URL=/api
ARG VITE_APP_NAME=Vividela
ARG VITE_TOKEN_EXPIRY_HOURS=24
ENV VITE_API_URL=$VITE_API_URL \
    VITE_APP_NAME=$VITE_APP_NAME \
    VITE_TOKEN_EXPIRY_HOURS=$VITE_TOKEN_EXPIRY_HOURS

RUN npm run build

# ---------- Étape 3 : image finale (nginx) ----------
FROM nginx:1.27-alpine AS runtime

# Template traité par envsubst au démarrage (variable BACKEND_URL)
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

ENV BACKEND_URL=http://backend:8080
EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
