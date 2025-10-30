import Database from 'better-sqlite3';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';

export interface DatabaseConfig {
  path: string;
  readonly?: boolean;
  verbose?: boolean;
}

export class DatabaseManager {
  private db: Database.Database;
  private config: DatabaseConfig;

  constructor(config: DatabaseConfig) {
    this.config = config;
    
    // Ensure directory exists
    const dbDir = dirname(config.path);
    if (!existsSync(dbDir)) {
      mkdirSync(dbDir, { recursive: true });
    }

    // Initialize database connection
    this.db = new Database(config.path, {
      readonly: config.readonly || false,
      verbose: config.verbose ? console.log : undefined,
    });

    // Enable foreign keys
    this.db.pragma('foreign_keys = ON');
    
    // Enable WAL mode for better concurrency
    if (!config.readonly) {
      this.db.pragma('journal_mode = WAL');
    }
  }

  /**
   * Get the raw database instance for direct queries
   */
  getInstance(): Database.Database {
    return this.db;
  }

  /**
   * Run database migrations
   */
  async runMigrations(): Promise<void> {
    const migrationsDir = join(__dirname, 'migrations');
    
    // Create migrations table if it doesn't exist
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version TEXT PRIMARY KEY,
        applied_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Get applied migrations
    const appliedMigrations = this.db
      .prepare('SELECT version FROM schema_migrations ORDER BY version')
      .all() as { version: string }[];

    const appliedVersions = new Set(appliedMigrations.map(m => m.version));

    // Find migration files
    const migrationFiles = [
      '001-initial-schema.sql'
      // Add more migrations here as they are created
    ];

    for (const filename of migrationFiles) {
      const version = filename.replace('.sql', '');
      
      if (appliedVersions.has(version)) {
        console.log(`Migration ${version} already applied, skipping`);
        continue;
      }

      const migrationPath = join(migrationsDir, filename);
      if (!existsSync(migrationPath)) {
        throw new Error(`Migration file not found: ${migrationPath}`);
      }

      console.log(`Applying migration: ${version}`);
      
      const migrationSql = readFileSync(migrationPath, 'utf-8');
      
      // Run migration in transaction
      const transaction = this.db.transaction(() => {
        this.db.exec(migrationSql);
        this.db.prepare('INSERT INTO schema_migrations (version) VALUES (?)').run(version);
      });

      transaction();
      console.log(`Migration ${version} applied successfully`);
    }
  }

  /**
   * Execute a transaction
   */
  transaction<T>(fn: (db: Database.Database) => T): T {
    const transaction = this.db.transaction(() => fn(this.db));
    return transaction();
  }

  /**
   * Close database connection
   */
  close(): void {
    this.db.close();
  }

  /**
   * Check if database is healthy
   */
  healthCheck(): { healthy: boolean; error?: string } {
    try {
      const result = this.db.prepare('SELECT 1 as test').get() as { test: number };
      return { healthy: result.test === 1 };
    } catch (error) {
      return { 
        healthy: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  /**
   * Get database info for debugging
   */
  getInfo(): {
    path: string;
    readonly: boolean;
    inMemory: boolean;
    foreignKeysEnabled: boolean;
  } {
    const foreignKeys = this.db.pragma('foreign_keys', { simple: true }) as number;
    
    return {
      path: this.config.path,
      readonly: this.config.readonly || false,
      inMemory: this.config.path === ':memory:',
      foreignKeysEnabled: foreignKeys === 1,
    };
  }
}

// Default database instance
let defaultDb: DatabaseManager | null = null;

export function getDatabase(): DatabaseManager {
  if (!defaultDb) {
    const dbPath = process.env.DATABASE_PATH || './data/apartment-water.db';
    defaultDb = new DatabaseManager({
      path: dbPath,
      verbose: process.env.NODE_ENV === 'development',
    });
  }
  return defaultDb;
}

export function initializeDatabase(): Promise<void> {
  const db = getDatabase();
  return db.runMigrations();
}

export function closeDatabase(): void {
  if (defaultDb) {
    defaultDb.close();
    defaultDb = null;
  }
}