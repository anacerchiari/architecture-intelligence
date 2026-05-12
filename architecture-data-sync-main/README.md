# 🔁 Data Sync Engine

Core da plataforma. Responsável por garantir consistência, reconciliação e definição de *source of truth*.

---

## 🎯 Responsabilidade

* Aplicar regras de consistência
* Resolver conflitos entre fontes de dados
* Definir *source of truth* por entidade
* Garantir processamento determinístico
* Produzir eventos normalizados

---

## 🧠 Problema que resolve

* Dados inconsistentes entre sistemas
* Falta de definição de ownership dos dados
* Reconciliação manual
* Sincronização implícita e não auditável

---

## ⚙️ Pipeline

```text
Event → Normalize → Apply Rules → Reconcile → Emit
```

---

## 🧩 Estrutura

```text
src/
  core/             → Orquestração do pipeline
  rules/            → Regras de negócio
  reconciliation/   → Resolução de conflitos
```

---

## 🔑 Conceitos-chave

* **Idempotência** → mesmo evento não gera efeitos duplicados
* **Determinismo** → mesma entrada = mesma saída
* **Source of Truth** → definido por entidade (ex: CRM vs Billing)

---

## 📤 Outputs

* Eventos reconciliados
* Estado consistente
* Base para Decision Engine e Knowledge Store

---

## 🚀 Futuro

* Versionamento de eventos
* Replay de eventos
* CDC (Debezium)
* Processamento stateful (Flink)

---
