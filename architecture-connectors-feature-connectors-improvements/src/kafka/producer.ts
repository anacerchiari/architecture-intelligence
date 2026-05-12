import { Kafka } from "kafkajs";
import { env } from "../config/env";

const kafka = new Kafka({
  clientId: "connectors",
  brokers: [env.kafkaBroker]
});

export const producer = kafka.producer();

export const connectKafka = async () => {
  await producer.connect();
  console.log("✅ Kafka connected");
};
