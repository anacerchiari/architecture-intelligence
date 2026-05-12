import express from "express";
import { connectKafka } from "./kafka/producer";
import webhook from "./routes/webhook";
import salesforce from "./routes/salesforce";
import { startSlack } from "./integrations/slack";
import { env } from "./config/env";

const app = express();
app.use(express.json());

app.use("/webhook", webhook);
app.use("/salesforce", salesforce);

const start = async () => {
  await connectKafka();

  app.listen(env.port, () => {
    console.log("🚀 API running on port " + env.port);
  });

  await startSlack();
};

start();
