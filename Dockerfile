FROM node:24-alpine

# HOME em /tmp: o container roda com o UID do host, que pode não existir na imagem.
ENV HOME=/tmp \
    ASTRO_TELEMETRY_DISABLED=1 \
    npm_config_update_notifier=false

WORKDIR /app
USER node
EXPOSE 4321
