// Backend test setup
import { beforeAll, afterAll, beforeEach } from 'vitest';

beforeAll(() => {
  // Global test setup
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_PATH = ':memory:'; // Use in-memory database for tests
});

afterAll(() => {
  // Global test cleanup
});

beforeEach(() => {
  // Reset before each test
});