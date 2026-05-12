import { applyRules } from "../rules/rules";
import { reconcile } from "../reconciliation/reconcile";

export function processEvent(event: any) {
  console.log("📥 Evento recebido:", event);

  const normalized = applyRules(event);
  const result = reconcile(normalized);

  console.log("✅ Evento processado:", result);
}
