import 'reflect-metadata/Reflect';
import 'dotenv/config';
import { afterEach, vi } from 'vitest';

process.env.NODE_ENV = 'test';
process.env.confirmEmailSecret = 'test';

afterEach(() => {
  vi.restoreAllMocks();
});
