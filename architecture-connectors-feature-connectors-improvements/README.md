# 🚀 Architecture Connectors — Run Guide

API de ingestão de eventos (Webhook, Salesforce, Slack) → Kafka

---

## 📦 Pré-requisitos

* Docker + Docker Compose
* Node.js 18+ (opcional, só se rodar fora do container)

---

## 📁 Estrutura

```id="s1"
src/
 ┣ config/
 ┣ integrations/
 ┣ kafka/
 ┣ routes/
 ┗ index.ts

Dockerfile
docker-compose.yml
package.json
.env
tsconfig.json
```

---

## ⚙️ 1. Configurar variáveis de ambiente

Crie o arquivo `.env`:

```env id="s2"
PORT=3000
KAFKA_BROKER=kafka:9092
KAFKA_CLIENT_ID=connectors

SLACK_BOT_TOKEN=
SLACK_SIGNING_SECRET=
```

> ⚠️ Slack é opcional. Se deixar vazio, ele será desativado.

---

## 🐳 2. Subir tudo com Docker

```bash id="s3"
docker compose up -d --build
```

![alt](imgs/kafkaUI.png)

---

## 🔍 3. Verificar se subiu

```bash id="s4"
docker ps
```

Você deve ver:

```txt id="s5"
kafka
kafka-ui
connectors-app
```

---

## 🌐 4. Acessos

* API → http://localhost:3000
* Kafka UI → http://localhost:8080

---

## 📡 5. Testar endpoints

### 🔹 Webhook

```bash id="s6"
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -d '{"id":"1","type":"test","message":"hello kafka"}'
```

---

### 🔹 Salesforce (simulado via webhook)

```bash id="s7"
curl -X POST http://localhost:3000/salesforce \
  -H "Content-Type: application/json" \
  -d '{"id":"sf1","type":"account.created"}'
```

---

## 🔍 6. Ver eventos no Kafka

1. Acesse: http://localhost:8080
2. Vá em **Topics**
3. Abra:

```txt id="s8"
events.raw
events.salesforce
events.slack
```

---

## ⚡ 7. (Opcional) Ativar Slack

### 1. Criar app

👉 https://api.slack.com/apps

---

### 2. Configurar `.env`

```env id="s9"
SLACK_BOT_TOKEN=xoxb-xxxx
SLACK_SIGNING_SECRET=xxxx
```

---

### 3. Expor local (ngrok)

```bash id="s10"
npx ngrok http 3001
```

---

### 4. Configurar no Slack

Event Subscriptions:

```txt id="s11"
https://SEU_NGROK/slack/events
```

Evento:

```txt id="s12"
app_mention
```

---

### 5. Testar

No Slack:

```txt id="s13"
@seu-bot hello
```

---

## 🧠 Fluxo da aplicação

```id="s14"
Webhook / Salesforce / Slack
        ↓
    Express API
        ↓
   Kafka Producer
        ↓
   Kafka Broker
        ↓
   Consumers (futuro)
```

---

## ⚠️ Troubleshooting

### ❌ Kafka não conecta

```bash id="s15"
docker logs kafka
```

---

### ❌ API não sobe

```bash id="s16"
docker logs connectors-app
```

---

### ❌ Porta em uso

Edite `.env`:

```env id="s17"
PORT=3001
```

---

## 🧩 Stack

* Node.js + Express
* TypeScript
* Kafka (kafkajs)
* Docker + Kafka UI
* Slack Bolt

---

