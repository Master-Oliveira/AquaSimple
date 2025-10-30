import { DatabaseManager } from '../db/database';
import { 
  TrimesterRecord, 
  TrimesterRecordCreate, 
  TrimesterRecordUpdate,
  TrimesterCode,
  TrimesterStatus 
} from './schemas';

export interface TrimesterRecordRepository {
  create(data: TrimesterRecordCreate): Promise<TrimesterRecord>;
  findById(id: number): Promise<TrimesterRecord | null>;
  findByYearAndTrimester(year: number, trimesterCode: TrimesterCode): Promise<TrimesterRecord | null>;
  findAll(): Promise<TrimesterRecord[]>;
  findByStatus(status: TrimesterStatus): Promise<TrimesterRecord[]>;
  update(id: number, data: TrimesterRecordUpdate): Promise<TrimesterRecord | null>;
  delete(id: number): Promise<boolean>;
  exists(year: number, trimesterCode: TrimesterCode): Promise<boolean>;
}

export class SqliteTrimesterRecordRepository implements TrimesterRecordRepository {
  constructor(private db: DatabaseManager) {}

  async create(data: TrimesterRecordCreate): Promise<TrimesterRecord> {
    return this.db.transaction((db) => {
      const stmt = db.prepare(`
        INSERT INTO trimester_records (year, trimester_code, gas_cost, water_heater_cost)
        VALUES (?, ?, ?, ?)
      `);
      
      const result = stmt.run(data.year, data.trimester_code, data.gas_cost, data.water_heater_cost);
      
      if (!result.lastInsertRowid) {
        throw new Error('Failed to create trimester record');
      }

      const created = this.findByIdSync(db, Number(result.lastInsertRowid));
      if (!created) {
        throw new Error('Failed to retrieve created trimester record');
      }

      return created;
    });
  }

  async findById(id: number): Promise<TrimesterRecord | null> {
    return this.findByIdSync(this.db.getInstance(), id);
  }

  private findByIdSync(db: any, id: number): TrimesterRecord | null {
    const stmt = db.prepare(`
      SELECT id, year, trimester_code, gas_cost, water_heater_cost, status, 
             created_at, updated_at
      FROM trimester_records 
      WHERE id = ?
    `);
    
    const row = stmt.get(id);
    return row ? this.mapRowToRecord(row) : null;
  }

  async findByYearAndTrimester(year: number, trimesterCode: TrimesterCode): Promise<TrimesterRecord | null> {
    const stmt = this.db.getInstance().prepare(`
      SELECT id, year, trimester_code, gas_cost, water_heater_cost, status, 
             created_at, updated_at
      FROM trimester_records 
      WHERE year = ? AND trimester_code = ?
    `);
    
    const row = stmt.get(year, trimesterCode);
    return row ? this.mapRowToRecord(row) : null;
  }

  async findAll(): Promise<TrimesterRecord[]> {
    const stmt = this.db.getInstance().prepare(`
      SELECT id, year, trimester_code, gas_cost, water_heater_cost, status, 
             created_at, updated_at
      FROM trimester_records 
      ORDER BY year DESC, trimester_code DESC
    `);
    
    const rows = stmt.all();
    return rows.map(row => this.mapRowToRecord(row));
  }

  async findByStatus(status: TrimesterStatus): Promise<TrimesterRecord[]> {
    const stmt = this.db.getInstance().prepare(`
      SELECT id, year, trimester_code, gas_cost, water_heater_cost, status, 
             created_at, updated_at
      FROM trimester_records 
      WHERE status = ?
      ORDER BY year DESC, trimester_code DESC
    `);
    
    const rows = stmt.all(status);
    return rows.map(row => this.mapRowToRecord(row));
  }

  async update(id: number, data: TrimesterRecordUpdate): Promise<TrimesterRecord | null> {
    return this.db.transaction((db) => {
      const updates: string[] = [];
      const values: any[] = [];

      if (data.year !== undefined) {
        updates.push('year = ?');
        values.push(data.year);
      }
      if (data.trimester_code !== undefined) {
        updates.push('trimester_code = ?');
        values.push(data.trimester_code);
      }
      if (data.gas_cost !== undefined) {
        updates.push('gas_cost = ?');
        values.push(data.gas_cost);
      }
      if (data.water_heater_cost !== undefined) {
        updates.push('water_heater_cost = ?');
        values.push(data.water_heater_cost);
      }
      if (data.status !== undefined) {
        updates.push('status = ?');
        values.push(data.status);
      }

      if (updates.length === 0) {
        return this.findByIdSync(db, id);
      }

      updates.push('updated_at = CURRENT_TIMESTAMP');
      values.push(id);

      const stmt = db.prepare(`
        UPDATE trimester_records 
        SET ${updates.join(', ')}
        WHERE id = ?
      `);

      const result = stmt.run(...values);
      
      if (result.changes === 0) {
        return null;
      }

      return this.findByIdSync(db, id);
    });
  }

  async delete(id: number): Promise<boolean> {
    const stmt = this.db.getInstance().prepare('DELETE FROM trimester_records WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  async exists(year: number, trimesterCode: TrimesterCode): Promise<boolean> {
    const stmt = this.db.getInstance().prepare(`
      SELECT 1 FROM trimester_records 
      WHERE year = ? AND trimester_code = ?
    `);
    
    return !!stmt.get(year, trimesterCode);
  }

  private mapRowToRecord(row: any): TrimesterRecord {
    return {
      id: row.id,
      year: row.year,
      trimester_code: row.trimester_code,
      gas_cost: String(row.gas_cost),
      water_heater_cost: String(row.water_heater_cost),
      status: row.status,
      created_at: row.created_at,
      updated_at: row.updated_at,
    };
  }
}