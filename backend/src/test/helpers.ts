import { DatabaseManager } from '../db/database';
import { SqliteTrimesterRecordRepository } from '../models/TrimesterRecordRepository';
import { SqliteApartmentRepository } from '../models/ApartmentRepository';
import { TrimesterServiceImpl } from '../services/TrimesterService';

/**
 * Test database utilities for creating in-memory databases
 */
export class TestDatabaseManager {
  private static instance: DatabaseManager | null = null;

  static getTestDatabase(): DatabaseManager {
    if (!TestDatabaseManager.instance) {
      TestDatabaseManager.instance = new DatabaseManager({
        path: ':memory:',
        verbose: false,
      });
    }
    return TestDatabaseManager.instance;
  }

  static async setupTestDatabase(): Promise<DatabaseManager> {
    const db = TestDatabaseManager.getTestDatabase();
    await db.runMigrations();
    return db;
  }

  static closeTestDatabase(): void {
    if (TestDatabaseManager.instance) {
      TestDatabaseManager.instance.close();
      TestDatabaseManager.instance = null;
    }
  }

  static async resetTestDatabase(): Promise<void> {
    TestDatabaseManager.closeTestDatabase();
    await TestDatabaseManager.setupTestDatabase();
  }
}

/**
 * Test fixtures for creating sample data
 */
export class TestFixtures {
  static createSampleTrimesterData() {
    return {
      year: 2024,
      trimester_code: 'T1' as const,
      gas_cost: '150.50',
      water_heater_cost: '75.25',
    };
  }

  static createSampleApartmentData() {
    return {
      display_name: 'Apartment 101',
      contact_email: 'tenant@example.com',
      active: true,
    };
  }

  static createSampleMeterReadingData(trimesterId: number, apartmentId: number) {
    return {
      trimester_id: trimesterId,
      apartment_id: apartmentId,
      reading_value: '123.456',
      entered_by: 'test-user',
    };
  }
}

/**
 * Service factory for tests
 */
export class TestServiceFactory {
  static createTrimesterService(db: DatabaseManager) {
    const trimesterRepo = new SqliteTrimesterRecordRepository(db);
    const apartmentRepo = new SqliteApartmentRepository(db);
    return new TrimesterServiceImpl(trimesterRepo, apartmentRepo);
  }

  static createRepositories(db: DatabaseManager) {
    return {
      trimesterRepo: new SqliteTrimesterRecordRepository(db),
      apartmentRepo: new SqliteApartmentRepository(db),
    };
  }
}

/**
 * Test helper functions
 */
export class TestHelpers {
  static async createTestTrimester(db: DatabaseManager) {
    const { trimesterRepo } = TestServiceFactory.createRepositories(db);
    return await trimesterRepo.create(TestFixtures.createSampleTrimesterData());
  }

  static async createTestApartment(db: DatabaseManager) {
    const { apartmentRepo } = TestServiceFactory.createRepositories(db);
    return await apartmentRepo.create(TestFixtures.createSampleApartmentData());
  }

  static isValidTrimesterRecord(record: any): boolean {
    return !!(
      record &&
      typeof record.id === 'number' &&
      typeof record.year === 'number' &&
      /^T[123]$/.test(record.trimester_code) &&
      typeof record.gas_cost === 'string' &&
      typeof record.water_heater_cost === 'string' &&
      /^(draft|data-collected|allocated)$/.test(record.status) &&
      typeof record.created_at === 'string' &&
      typeof record.updated_at === 'string'
    );
  }

  static isValidApartment(apartment: any): boolean {
    return !!(
      apartment &&
      typeof apartment.id === 'number' &&
      typeof apartment.display_name === 'string' &&
      typeof apartment.active === 'boolean' &&
      typeof apartment.created_at === 'string'
    );
  }
}