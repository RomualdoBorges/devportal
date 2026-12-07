# ==========================================
# STAGE 1 - BUILD DA APLICAÇÃO
# ==========================================
FROM node:22-bookworm-slim AS builder

# Workspace que será compilado.
ARG APP

# Endereços públicos dos microfrontends.
ARG VITE_REMOTE_USERS_URL=http://localhost:3001
ARG VITE_REMOTE_DASHBOARD_URL=http://localhost:3002
ARG VITE_REMOTE_REPORTS_URL=http://localhost:3003

# Disponibiliza as variáveis durante o build.
ENV VITE_REMOTE_USERS_URL=${VITE_REMOTE_USERS_URL}
ENV VITE_REMOTE_DASHBOARD_URL=${VITE_REMOTE_DASHBOARD_URL}
ENV VITE_REMOTE_REPORTS_URL=${VITE_REMOTE_REPORTS_URL}

# Diretório de trabalho dentro do container.
WORKDIR /app

# Copia os arquivos do monorepo.
COPY . .

# Instala as dependências utilizando o package-lock.json.
RUN npm ci

# Compila somente o workspace selecionado.
RUN npm run build --workspace=${APP}


# ==========================================
# STAGE 2 - SERVIDOR DE PRODUÇÃO
# ==========================================
FROM nginx:stable-alpine AS production

# Identifica a aplicação compilada no stage anterior.
ARG APP

# Remove os arquivos padrão do Nginx.
RUN rm -rf /usr/share/nginx/html/*

# Copia a configuração personalizada do Nginx.
COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf

# Copia somente os arquivos compilados da aplicação.
COPY --from=builder /app/apps/${APP}/dist/ /usr/share/nginx/html/

# Valida a configuração do Nginx.
RUN nginx -t

# Porta interna do container.
EXPOSE 80

# Verifica periodicamente a disponibilidade do Nginx.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1/health || exit 1

# Inicia o Nginx em primeiro plano.
CMD ["nginx", "-g", "daemon off;"]
