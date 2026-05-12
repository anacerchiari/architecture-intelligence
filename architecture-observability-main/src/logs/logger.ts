export function log(event: string, payload: any) {
  console.log(JSON.stringify({
    event,
    payload,
    timestamp: new Date().toISOString()
  }));
}
