import { Router } from "express";
import { producer } from "../kafka/producer";

const router = Router();

router.post("/", async (req, res) => {
  await producer.send({
    topic: "events.raw",
    messages: [{ value: JSON.stringify(req.body) }]
  });

  res.json({ status: "webhook received" });
});

export default router;
