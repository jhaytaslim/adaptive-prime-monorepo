import * as bcu from 'bigint-crypto-utils';

export async function generateSafeLikePrime(bits = 512): Promise<bigint> {
  if (bits < 64) throw new Error('bits too small');
  while (true) {
    const q = await bcu.prime(bits - 1);
    const p = 2n * q + 1n;
    if (await bcu.isProbablyPrime(p)) return p;
  }
}

export async function generateSmoothPrime(bits = 1024, upTo = 100): Promise<bigint> {
  const smalls = sievePrimes(upTo);
  while (true) {
    let prod = 1n;
    for (const sp of smalls) {
      if (Math.random() < 0.6) prod *= BigInt(sp);
    }
    if (prod === 1n) continue;
    const target = 1n << BigInt(bits - 1);
    const k = target / prod;
    if (k === 0n) continue;
    const candidate = prod * k + 1n;
    if (candidate.toString(2).length !== bits) continue;
    if (await bcu.isProbablyPrime(candidate)) return candidate;
  }
}

function sievePrimes(n: number): number[] {
  const s = new Array(n + 1).fill(true);
  s[0] = s[1] = false;
  for (let i = 2; i * i <= n; i++) if (s[i]) for (let j = i * i; j <= n; j += i) s[j] = false;
  const out: number[] = [];
  for (let i = 2; i <= n; i++) if (s[i]) out.push(i);
  return out;
}
