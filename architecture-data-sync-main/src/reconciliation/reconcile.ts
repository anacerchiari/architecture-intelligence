export function reconcile(event: any) {
  console.log("🔄 Reconciliando...");
  return { ...event, reconciled: true };
}
