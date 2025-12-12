import express from "express";
import { router } from "./routes";

const app = express();
app.use(express.json({ limit: "2mb" }));
app.use("/api", router);

export { app };

let server: import("http").Server | null = null;

export function startServer(port: number = 3001) {
  port = process.env.PORT ? Number(process.env.PORT) : port;
  if (!server) {
    server = app.listen(port, () => {
      console.log(`Backend listening on ${port}`);
    });
  }
  return server;
}

export function closeServer() {
  if (server) {
    server.close(() => {
      server = null;
      console.log("Server closed");
    });
  }
}
