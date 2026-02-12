import { registerAs } from '@nestjs/config';
import { RedisConfig } from './redis.config';

export default registerAs('redis', (): RedisConfig => {
  const redisUrl = process.env.REDIS_URL;
  if (redisUrl) {
    const url = new URL(redisUrl);
    return {
      host: url.hostname,
      port: parseInt(url.port, 10),
      password: url.password || undefined,
      db: parseInt(url.pathname.slice(1), 10) || 0,
    };
  }
  return {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD,
    db: parseInt(process.env.REDIS_DB || '0', 10),
  };
});
