import request from "supertest";
import { app, startServer, closeServer } from "../src/main";
import { selectPrimeForProfile } from "../src/services";

jest.setTimeout(300000);

let server: import("http").Server | null = null;

beforeAll((done) => {
  server = startServer(3001); // Start once
  server.on("listening", done); // Ensure callback fires
});

afterAll((done) => {
  if (server) {
    closeServer(); // Graceful shutdown
    server.on("close", done); // Wait for close
  } else {
    done();
  }
});

afterEach((done) => {
  // Optional: Reset state per test if needed (e.g., clear mocks/DB)
  done();
});

test("server key endpoint returns publicPem", async () => {
  const res = await request(app)
    .post("/api/server/key")
    .send({ profile: "low_power" })
    .expect(200);
  expect(res.body.keyId).toBeDefined();
  expect(res.body.publicPem).toContain("BEGIN PUBLIC KEY");
});

test("inspection endpoint returns analysis", async () => {
  const p = await selectPrimeForProfile("low_power");
  const hexP = p.toString(16);
  const res = await request(app)
    .post("/api/bench/inspect")
    .send({ hexP })
    .expect(200);
  expect(res.body).toHaveProperty("cofactor");
});
