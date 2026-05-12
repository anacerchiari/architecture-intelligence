# Architecture Intelligence Platform

![Kafka](https://img.shields.io/badge/Kafka-000000?style=for-the-badge&logo=apachekafka&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonaws&logoColor=white)
![Kafka Streams](https://img.shields.io/badge/EventDriven-FF6F00?style=for-the-badge&logo=apachekafka&logoColor=white)

Plataforma orientada a eventos para ingestão, sincronização, enriquecimento e consumo inteligente de dados, projetada para suportar o assistente interno **dAIsy**.

---

## 🧠 Problem Context

Atualmente, o ecossistema apresenta falhas críticas de sincronização entre Salesforce (CRM) e Postgres (sistema operacional):

- Falhas silenciosas de integração  
- Dados inconsistentes entre sistemas  
- Ausência de definição clara de source of truth  
- Reconciliação manual recorrente  

Esses problemas já fazem parte da operação diária, reduzindo confiabilidade e eficiência do sistema.

---

## 🎯 Solution Overview

A solução propõe uma arquitetura event-driven baseada em Apache Kafka, onde todas as mudanças de estado são tratadas como eventos rastreáveis e processados de forma determinística.

### Objetivos principais:
- Garantir consistência de dados  
- Tornar o sistema auditável  
- Eliminar sincronizações implícitas  
- Suportar RAG para o assistente dAIsy  

---

## 🧱 Architecture

### 📌 Visão geral da arquitetura

![alt](DOC/mermaid-diagram.png)

![diagram](DOC/arquitetura_hub_ai.png)

---

### 📌 Modelo de eventos (Event-Driven Flow)

![diagram](DOC/mermaid-sync.png)

---

### 📌 Integration Connectors

![diagram](DOC/architecture_connectors.png)

---

### 📌 Security & Access Control

![diagram](DOC/seguranca_pro.png)

---

### 📌 Authentication (OAuth / JWT Flow)

![diagram](DOC/seguranca_auth.png)

---

### 📌 System Observability

![diagram](DOC/observabilidade_pro.png)

---

## 🧠 Architecture Knowledge Store / Observability

Camada de visibilidade do sistema:

- Logs estruturados  
- Métricas  
- Tracing  
- Detecção de inconsistências  

---

## 🖥️ Architecture Web Console

Interface interna:

- Dashboard (React / Next.js)  
- Upload de ficheiros  
- Visualização de decisões  
- Histórico de queries  

---

## 🔁 Data Flow

- Dados entram via conectores (Salesforce, Postgres, Slack, transcripts)  
- Eventos são publicados no Kafka  
- Data Sync aplica regras de consistência  
- Dados alimentam:  
  - Decision Engine  
  - Knowledge Store (RAG)  

- O assistente responde via Slack, Web e Salesforce  

---

## 🧩 Key Design Decisions

- Arquitetura orientada a eventos para desacoplamento  
- Source-of-truth explícito por entidade  
- Processamento determinístico de dados  
- Observabilidade como requisito central  

---

## 🚀 Evolution Path

A arquitetura permite evolução progressiva:

- Introdução de processamento stateful com Apache Flink  
- CDC com Debezium para sincronização confiável  
- Escala do vector store (Pinecone / Weaviate)  

---

## 🧩 6. Architecture Layers

### 🔹 6.1 API Layer (API Gateway)

Responsável por:

- Centralizar acesso às APIs  
- Autenticação e autorização  
- Rate limiting  
- Observabilidade  

---

### 🔹 6.2 Orchestration Layer (Integration Hub)

Core da solução:

- Orquestra fluxos de integração  
- Gerencia regras de negócio  
- Coordena chamadas internas e externas  

---

### 🔹 6.3 Services Layer

- Microsserviços independentes  
- Baixo acoplamento  
- Alta coesão  
- Domínios específicos  

---

### 🔹 6.4 Messaging Layer

- Comunicação assíncrona  
- Event streaming (Kafka)  
- Resiliência e desacoplamento  

---

### 🔹 6.5 Intelligence Layer (AI)

- Integração com modelos de IA  
- NLP e automação de decisões  
- Base para o assistente dAIsy (RAG)  

---

## 🔁 7. Data Flow

- Dados entram via conectores (Salesforce, Postgres, Slack, transcripts)  
- Eventos são publicados no Kafka  
- Data Sync aplica regras de consistência  
- Dados alimentam:  
  - Decision Engine  
  - Knowledge Store (RAG)  

- O assistente responde via Slack, Web e Salesforce  

---

## 🧠 8. Knowledge Store & Observability

Camada de visibilidade do sistema:

- Logs estruturados  
- Métricas de performance  
- Tracing distribuído  
- Detecção de inconsistências  
- Base para RAG  

---

## 🖥️ 9. Web Console (Internal Interface)

Interface interna para operação do sistema:

- Dashboard (React / Next.js)  
- Upload de ficheiros  
- Visualização de decisões  
- Histórico de queries  

---

## 🧩 10. Key Design Decisions

- Arquitetura orientada a eventos para desacoplamento  
- Source-of-truth explícito por entidade  
- Processamento determinístico de dados  
- Observabilidade como requisito central  
- API-first + event-driven híbrido  

---

## 🚀 11. Scalability & Resilience

- Escalabilidade horizontal  
- Retry automático em falhas  
- Circuit breaker  
- Load balancing  
- Processamento assíncrono  

---

## 🔐 12. Security & Governance

### Segurança

- OAuth / JWT  
- Criptografia de dados sensíveis  
- Controle de acesso baseado em roles  

### Governança

- Versionamento de APIs  
- Logs centralizados  
- Auditoria de integrações  
- Monitoramento contínuo  

---

## 📈 13. Evolution Path

A arquitetura permite evolução progressiva:

- Processamento stateful com **Apache Flink**  
- CDC com **Debezium**  
- Escala do vector store (Pinecone / Weaviate)  
- Expansão do RAG engine  

---

## 💡 14. Benefits

- Redução de complexidade de integrações  
- Maior velocidade de entrega  
- Facilidade de manutenção  
- Alta disponibilidade  
- Base sólida para IA corporativa  

---

## 🏁 15. Conclusion

Esta arquitetura estabelece uma base sólida para um ecossistema de integração moderno, escalável e preparado para inteligência artificial, reduzindo acoplamento e aumentando a capacidade de evolução contínua da plataforma.