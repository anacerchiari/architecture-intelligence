import { App } from "@slack/bolt";
import { producer } from "../kafka/producer";

const slackApp = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET
});

slackApp.event("app_mention", async ({ event }) => {
  await producer.send({
    topic: "events.slack",
    messages: [{ value: JSON.stringify(event) }]
  });
});

export const startSlack = async () => {
  await slackApp.start(3001);
  console.log("⚡ Slack bot running");
};
