export function applyRules(event: any) {
  console.log("⚙️ Aplicando regras...");
  return { ...event, normalized: true };
}
