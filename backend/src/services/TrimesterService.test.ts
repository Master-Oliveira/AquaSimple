import { describe, test, expect, beforeEach, afterAll } from 'vitest';
import { TestDatabaseManager, TestServiceFactory, TestFixtures, TestHelpers } from '../test/helpers';
import { DatabaseManager } from '../db/database';

describe('TrimesterService', () => {
  let db: DatabaseManager;
  let trimesterService: ReturnType<typeof TestServiceFactory.createTrimesterService>;

  beforeEach(async () => {
    await TestDatabaseManager.resetTestDatabase();
    db = TestDatabaseManager.getTestDatabase();
    trimesterService = TestServiceFactory.createTrimesterService(db);
  });

  afterAll(() => {
    TestDatabaseManager.closeTestDatabase();
  });

  describe('createTrimester', () => {
    test('should create a new trimester with valid data', async () => {
      const trimesterData = TestFixtures.createSampleTrimesterData();
      
      const result = await trimesterService.createTrimester(trimesterData);
      
      expect(result).toBeDefined();
      expect(TestHelpers.isValidTrimesterRecord(result)).toBe(true);
      expect(result.year).toBe(trimesterData.year);
      expect(result.trimester_code).toBe(trimesterData.trimester_code);
      expect(parseFloat(result.gas_cost)).toBe(parseFloat(trimesterData.gas_cost));
      expect(parseFloat(result.water_heater_cost)).toBe(parseFloat(trimesterData.water_heater_cost));
      expect(result.status).toBe('draft');
    });

    test('should reject duplicate trimester for same year and period', async () => {
      const trimesterData = TestFixtures.createSampleTrimesterData();
      
      // Create first trimester
      await trimesterService.createTrimester(trimesterData);
      
      // Attempt to create duplicate
      await expect(trimesterService.createTrimester(trimesterData))
        .rejects.toThrow('Trimester T1 for year 2024 already exists');
    });

    test('should validate input data', async () => {
      const invalidData = {
        year: 2019, // Invalid: too early
        trimester_code: 'T1',
        gas_cost: '150.50',
        water_heater_cost: '75.25',
      };
      
      await expect(trimesterService.createTrimester(invalidData))
        .rejects.toThrow();
    });
  });

  describe('getTrimesterById', () => {
    test('should return trimester when found', async () => {
      const created = await trimesterService.createTrimester(TestFixtures.createSampleTrimesterData());
      
      const result = await trimesterService.getTrimesterById(created.id);
      
      expect(result).toBeDefined();
      expect(result?.id).toBe(created.id);
    });

    test('should return null when not found', async () => {
      const result = await trimesterService.getTrimesterById(999);
      
      expect(result).toBeNull();
    });

    test('should reject invalid ID', async () => {
      await expect(trimesterService.getTrimesterById(-1))
        .rejects.toThrow('Invalid trimester ID');
    });
  });

  describe('getAllTrimesters', () => {
    test('should return empty array when no trimesters exist', async () => {
      const result = await trimesterService.getAllTrimesters();
      
      expect(result).toEqual([]);
    });

    test('should return all trimesters ordered by year and trimester', async () => {
      // Create multiple trimesters
      await trimesterService.createTrimester({ ...TestFixtures.createSampleTrimesterData(), year: 2024, trimester_code: 'T1' });
      await trimesterService.createTrimester({ ...TestFixtures.createSampleTrimesterData(), year: 2024, trimester_code: 'T2' });
      await trimesterService.createTrimester({ ...TestFixtures.createSampleTrimesterData(), year: 2023, trimester_code: 'T3' });
      
      const result = await trimesterService.getAllTrimesters();
      
      expect(result).toHaveLength(3);
      // Should be ordered by year DESC, trimester DESC
      expect(result[0].year).toBe(2024);
      expect(result[0].trimester_code).toBe('T2');
      expect(result[1].year).toBe(2024);
      expect(result[1].trimester_code).toBe('T1');
      expect(result[2].year).toBe(2023);
      expect(result[2].trimester_code).toBe('T3');
    });
  });
});