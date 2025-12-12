import { generateSafeLikePrime, generateSmoothPrime } from "@apm/crypto-core";
import forge from "node-forge";
import * as bcu from "bigint-crypto-utils";

export type DeviceProfile =
  | "low_power"
  | "standard"
  | "high_security"
  | "bad_large_smooth";

export async function selectPrimeForProfile(
  profile: DeviceProfile
): Promise<bigint> {
  switch (profile) {
    case "low_power":
      return generateSafeLikePrime(512);
    case "standard":
      return generateSafeLikePrime(1024);
    case "high_security":
      return generateSafeLikePrime(2048);
    case "bad_large_smooth":
      return generateSmoothPrime(1536, 100);
    default:
      return generateSafeLikePrime(1024);
  }
}

export async function makeRsaKeyPairFromPrimes(p: bigint, q: bigint) {
  const e = 65537n;
  const n = p * q;
  const phi = (p - 1n) * (q - 1n);
  const d = bcu.modInv(e, phi);
  const dp = d % (p - 1n);
  const dq = d % (q - 1n);
  const qi = bcu.modInv(q, p);

  const big = (x: bigint) => new forge.jsbn.BigInteger(x.toString(16), 16);
  const privateKey = forge.pki.rsa.setPrivateKey(
    big(n),
    big(e),
    big(d),
    big(p),
    big(q),
    big(dp),
    big(dq),
    big(qi)
  );
  const privatePem = forge.pki.privateKeyToPem(privateKey);
  // const publicPem = forge.pki.publicKeyToPem(privateKey.publicKey);

  const publicKey = forge.pki.setRsaPublicKey(privateKey.n, privateKey.e);
  const publicPem = forge.pki.publicKeyToPem(publicKey);
  return { privatePem, publicPem, n: n.toString(), e: e.toString() };
}
