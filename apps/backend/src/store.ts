// import { v4 as uuidv4 } from 'uuid';
import { randomUUID } from "crypto";

type Rec = {
  id: string;
  privatePem: string;
  publicPem: string;
  profile: string;
  createdAt: number;
  ttlSeconds: number;
};
const serverStore = new Map<string, Rec>();
const clientStore = new Map<string, string>();

export function storeServerKey(
  privatePem: string,
  publicPem: string,
  profile: string
) {
  const id = randomUUID();
  const rec = {
    id,
    privatePem,
    publicPem,
    profile,
    createdAt: Date.now(),
    ttlSeconds: 3600,
  };
  serverStore.set(id, rec);
  return rec;
}

export function getServerPublic(id: string) {
  return serverStore.get(id)?.publicPem ?? null;
}

export function storeClientPublicKey(deviceId: string, publicPem: string) {
  clientStore.set(deviceId, publicPem);
}

export function getClientPublic(deviceId: string) {
  return clientStore.get(deviceId) ?? null;
}
