import { processEvent } from "./core/processor";

console.log("🔁 Data Sync Engine iniciado");

const fakeEvent = { type: "UPDATE_ACCOUNT", payload: { id: 1 } };

processEvent(fakeEvent);
