import { smallFactorTest } from '@apm/crypto-core';
import { powMod } from '@apm/crypto-core';
import { performance } from 'perf_hooks';

export async function inspectPrime(hexP: string) {
  const p = BigInt('0x' + hexP);
  const res = await smallFactorTest(p - 1n, 1000);
  return { smallFactors: Array.from(res.smallFactors.entries()), cofactor: res.cofactor.toString() };
}

export async function pollardPminusOne(N: bigint, B = 500) {
  const t0 = performance.now();
  let a = 2n;
  for (let j = 2; j <= B; j++) a = powMod(a, BigInt(j), N);
  const g = gcd(a - 1n, N);
  const t1 = performance.now();
  return { factor: (g > 1n && g < N) ? g.toString() : null, timeMs: t1 - t0 };
}

export async function pohligHellmanTime(p: bigint) {
  const t0 = performance.now();
  const res = await smallFactorTest(p - 1n, 500);
  const g = 2n;
  const x = 123n;
  const h = powMod(g, x, p);
  for (const [qStr] of res.smallFactors.entries()) {
    const q = BigInt(qStr);
    if (q <= 1n) continue;
    powMod(g, q, p);
  }
  const t1 = performance.now();
  return t1 - t0;
}

function gcd(a: bigint, b: bigint) {
  let x = a >= 0n ? a : -a;
  let y = b >= 0n ? b : -b;
  while (y) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}
