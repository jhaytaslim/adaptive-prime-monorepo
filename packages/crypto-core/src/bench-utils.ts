export function powMod(base: bigint, exp: bigint, mod: bigint) {
  let r = 1n;
  let b = base % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return r;
}

export async function smallFactorTest(n: bigint, bound = 1000): Promise<{ smallFactors: Map<number, number>, cofactor: bigint }> {
  let x = n;
  const smallFactors = new Map<number, number>();
  for (let p = 2; p <= bound; p++) {
    while (x % BigInt(p) === 0n) {
      smallFactors.set(p, (smallFactors.get(p) || 0) + 1);
      x /= BigInt(p);
    }
    if (x === 1n) break;
  }
  return { smallFactors, cofactor: x };
}
