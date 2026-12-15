import express from "express";
import { createStore } from "./store.js";

export function createApp(store = createStore()) {
  const app = express();
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/smoke-test", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/items", (_req, res) => {
    res.json(store.list());
  });

  app.post("/items", (req, res) => {
    try {
      const item = store.add(req.body?.name);
      res.status(201).json(item);
    } catch (error) {
      res.status(error.status ?? 500).json({ error: error.message });
    }
  });

  return app;
}
