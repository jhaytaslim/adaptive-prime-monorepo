import { performance } from 'perf_hooks';

let oqs: any = null;
try {
  oqs = require('@open-quantum-safe/liboqs');
} catch (e) {
  oqs = null;
}

export function pqcAvailable(): boolean {
  return !!oqs;
}

export async function kyberKeypair(): Promise<any> {
  if (!oqs) throw new Error('PQC lib not installed');
  const t0 = performance.now();
  const kem = oqs.KEM('Kyber512');
  const kp = kem.generateKeyPair();
  const t1 = performance.now();
  return { ...kp, timeMs: t1 - t0 };
}

export async function kyberEncapsulate(publicKey: Uint8Array) {
  if (!oqs) throw new Error('PQC lib not installed');
  const kem = oqs.KEM('Kyber512');
  const t0 = performance.now();
  const res = kem.encapsulate(publicKey);
  const t1 = performance.now();
  return { ...res, timeMs: t1 - t0 };
}

export async function kyberDecapsulate(ciphertext: Uint8Array, secretKey: Uint8Array) {
  if (!oqs) throw new Error('PQC lib not installed');
  const kem = oqs.KEM('Kyber512');
  const t0 = performance.now();
  const ss = kem.decapsulate(ciphertext, secretKey);
  const t1 = performance.now();
  return { sharedSecret: ss, timeMs: t1 - t0 };
}
