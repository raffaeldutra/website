# Atalhos do site. Tudo roda em Docker; não precisa de Node no host.
# Rode `make` ou `make help` para ver os alvos disponíveis.

-include .env

DEV_PORT     ?= 4325
PREVIEW_PORT ?= 8325
BIND_IP      ?= 0.0.0.0
HOST_UID     := $(shell id -u)
HOST_GID     := $(shell id -g)
HOSTNAME      := $(shell hostname)
ALLOWED_HOSTS ?= $(HOSTNAME),$(HOSTNAME).local
export ALLOWED_HOSTS BIND_IP DEV_PORT PREVIEW_PORT HOST_UID HOST_GID

# Endereço mostrado ao subir os servidores: o IP da máquina na rede, quando exposto.
LAN_IP := $(shell ip -4 route get 1.1.1.1 2>/dev/null | sed -n 's/.* src \([0-9.]*\).*/\1/p')
URL_IP := $(if $(filter 0.0.0.0,$(BIND_IP)),$(or $(LAN_IP),localhost),$(BIND_IP))

COMPOSE := docker compose
ALL     := $(COMPOSE) --profile tools --profile preview
RUN     := $(COMPOSE) run --rm node

.DEFAULT_GOAL := help
.PHONY: help image install up down restart logs ps shell build preview preview-down check add update outdated clean distclean

help: ## Mostra esta ajuda
	@grep -hE '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) \
		| awk 'BEGIN{FS=":.*?## "}{printf "  \033[36m%-14s\033[0m %s\n", $$1, $$2}'

image: ## (Re)constrói a imagem Docker
	$(COMPOSE) build --pull dev

install: ## Instala as dependências a partir do package-lock.json
	$(RUN) npm ci

node_modules: package.json package-lock.json
	$(RUN) npm ci
	@touch node_modules

up: node_modules ## Sobe o servidor com live-reload
	$(COMPOSE) up -d dev
	@echo "Servidor em http://$(URL_IP):$(DEV_PORT)  (logs: make logs)"

down: ## Derruba todos os containers
	$(ALL) down --remove-orphans

restart: ## Reinicia o servidor de desenvolvimento
	$(COMPOSE) restart dev

logs: ## Acompanha os logs
	$(ALL) logs -f

ps: ## Lista os containers
	$(ALL) ps

shell: ## Abre um shell em um container Node
	$(RUN) sh

build: node_modules ## Gera o site estático em ./dist
	$(RUN) npm run build

preview: build ## Faz o build e serve ./dist com nginx
	$(COMPOSE) --profile preview up -d preview
	@echo "Preview em http://$(URL_IP):$(PREVIEW_PORT)"

preview-down: ## Para apenas o preview
	$(COMPOSE) --profile preview rm -sf preview

check: node_modules ## Verifica tipos e erros nos templates e no conteúdo
	$(RUN) npm run check

add: ## Adiciona um pacote: make add PKG=nome
	@test -n "$(PKG)" || { echo "Uso: make add PKG=nome"; exit 1; }
	$(RUN) npm install $(PKG)

update: ## Atualiza as dependências dentro das faixas do package.json
	$(RUN) npm update

outdated: ## Lista dependências desatualizadas
	-$(RUN) npm outdated

clean: ## Remove dist/ e o cache .astro/
	rm -rf dist .astro

distclean: down clean ## Remove também node_modules/ e a imagem
	rm -rf node_modules
	-docker image rm raffaeldutra-site:dev
