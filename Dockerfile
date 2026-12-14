# STAGE 1 - BUILD DA APLICAÇÃO
FROM node:22-bookworm-slim AS builder

# Workspace que será compilado.
ARG APP

# Endereços públicos dos microfrontends.
ARG VITE_REMOTE_USERS_URL=http://localhost:3001
ARG VITE_REMOTE_DASHBOARD_URL=http://localhost:3002
ARG VITE_REMOTE_REPORTS_URL=http://localhost:3003

ENV VITE_REMOTE_USERS_URL=${VITE_REMOTE_USERS_URL}
ENV VITE_REMOTE_DASHBOARD_URL=${VITE_REMOTE_DASHBOARD_URL}
ENV VITE_REMOTE_REPORTS_URL=${VITE_REMOTE_REPORTS_URL}

WORKDIR /app

COPY . .

RUN npm ci

# Compila somente o workspace selecionado.
RUN npm run build --workspace=${APP}


# STAGE 2 - SERVIDOR DE PRODUÇÃO
FROM nginx:stable-alpine AS production

# Identifica a aplicação compilada no stage anterior.
ARG APP

RUN rm -rf /usr/share/nginx/html/*

COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /app/apps/${APP}/dist/ /usr/share/nginx/html/

RUN nginx -t

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
