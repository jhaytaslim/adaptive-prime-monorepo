import express from 'express';
import { storeServerKey, storeClientPublicKey } from './store';
import { selectPrimeForProfile, makeRsaKeyPairFromPrimes } from './services';
import { inspectPrime, pollardPminusOne, pohligHellmanTime } from './bench';

export const router = express.Router();

router.post('/client/register', (req, res) => {
  const { deviceId, publicPem } = req.body;
  if (!deviceId || !publicPem) return res.status(400).json({ error: 'missing' });
  storeClientPublicKey(deviceId, publicPem);
  return res.json({ ok: true });
});

router.post('/server/key', async (req, res) => {
  const { profile } = req.body;
  const p = await selectPrimeForProfile(profile);
  const q = await (await import('bigint-crypto-utils')).prime(64);
  const keypair = await makeRsaKeyPairFromPrimes(p, q);
  const rec = storeServerKey(keypair.privatePem, keypair.publicPem, profile);
  return res.json({ keyId: rec.id, publicPem: rec.publicPem });
});

router.post('/bench/inspect', async (req, res) => {
  const { hexP } = req.body;
  try {
    const analysis = await inspectPrime(hexP);
    return res.json(analysis);
  } catch (e: any) {
    return res.status(400).json({ error: e.message });
  }
});

router.post('/bench/attack', async (req, res) => {
  const { hexP } = req.body;
  try {
    const p = BigInt('0x' + hexP);
    const phTime = await pohligHellmanTime(p);
    const qOther = await (await import('bigint-crypto-utils')).prime(64);
    const N = p * qOther;
    const pollard = await pollardPminusOne(N, 500);
    return res.json({ pohligMs: phTime, pollard: pollard });
  } catch (e: any) {
    return res.status(400).json({ error: e.message });
  }
});
