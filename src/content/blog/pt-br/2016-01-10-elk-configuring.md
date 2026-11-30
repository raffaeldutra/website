---
title: "Instalando ELK Stack"
date: 2016-01-08
tags: ["elk", "infraestructure", "elasticsearch", "kibana", "filebeat"]
draft: true
---

## Elasticsearch
#### Configurando
Descomentar opção de network.host e setar para todas as redes.

```bash
# ---------------------------------- Network -----------------------------------
#
# Set the bind address to a specific IP (IPv4 or IPv6):
#
network.host: 127.0.0.1
#
# Set a custom port for HTTP:
#
http.port: 9200
```
