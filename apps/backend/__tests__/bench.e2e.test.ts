import { pohligHellmanTime, pollardPminusOne } from "../src/bench";

// ---- deterministic test primes ----
// tiny safe-like prime
const pSmall = BigInt(499); // p-1 = 2 * 2 * 2 * 2 * 31
// tiny smooth-like prime
const pLargeSmooth = BigInt(761); // p-1 = 2 * 2 * 2 * 5 * 19

jest.setTimeout(15000); // 15 seconds max

test("compare small-safe vs large-smooth attack times (deterministic)", async () => {
  // ----------------------
  // Pohlig–Hellman timings
  // ----------------------
  const pohSmall = await pohligHellmanTime(pSmall);
  const pohLarge = await pohligHellmanTime(pLargeSmooth);

  // Smooth prime must be MUCH easier to attack
  expect(pohLarge).toBeLessThan(pohSmall);

  // -------------------------------------
  // Pollard p−1 should defeat smooth N fast
  // -------------------------------------
  const qOther = BigInt(823);
  const Nbad = pLargeSmooth * qOther;

  const pollard = await pollardPminusOne(Nbad, 200);

  expect(pollard.timeMs).toBeLessThan(5000);
});
