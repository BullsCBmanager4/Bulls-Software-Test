import Redis from 'ioredis';
import { env } from '../config/env.js';

export const redis = env.redisUrl ? new Redis(env.redisUrl, { lazyConnect: true }) : null;

export const checkRedis = async () => {
  if (!redis) return { ok: false, reason: 'REDIS_URL not configured' };
  try {
    await redis.connect();
    await redis.ping();
    await redis.disconnect();
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: error.message };
  }
};
