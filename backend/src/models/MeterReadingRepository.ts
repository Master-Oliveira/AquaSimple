import { DatabaseManager } from '../db/database';
import { MeterReading, MeterReadingCreate, MeterReadingUpdate } from './schemas';

export interface MeterReadingRepository {
  create(data: MeterReadingCreate): Promise<MeterReading>;
  findById(id: number): Promise<MeterReading | null>;
  findByTrimesterAndApartment(trimesterId: number, apartmentId: number): Promise<MeterReading | null>;
  findByTrimester(trimesterId: number): Promise<MeterReading[]>;
  findByApartment(apartmentId: number): Promise<MeterReading[]>;
  update(id: number, data: MeterReadingUpdate): Promise<MeterReading | null>;
  delete(id: number): Promise<boolean>;
  existsForTrimesterAndApartment(trimesterId: number, apartmentId: number): Promise<boolean>;
}

export class SqliteMeterReadingRepository implements MeterReadingRepository {
  constructor(private db: DatabaseManager) {}

  async create(data: MeterReadingCreate): Promise<MeterReading> {
    return this.db.transaction((db) => {
      const stmt = db.prepare(`
        INSERT INTO meter_readings (trimester_id, apartment_id, reading_value, entered_by)
        VALUES (?, ?, ?, ?)
      `);
      
      const result = stmt.run(data.trimester_id, data.apartment_id, data.reading_value, data.entered_by);
      
      if (!result.lastInsertRowid) {
        throw new Error('Failed to create meter reading');
      }

      const created = this.findByIdSync(db, Number(result.lastInsertRowid));
      if (!created) {
        throw new Error('Failed to retrieve created meter reading');
      }

      return created;
    });
  }

  async findById(id: number): Promise<MeterReading | null> {
    return this.findByIdSync(this.db.getInstance(), id);
  }

  private findByIdSync(db: any, id: number): MeterReading | null {
    const stmt = db.prepare(`
      SELECT id, trimester_id, apartment_id, reading_value, entered_at, entered_by
      FROM meter_readings 
      WHERE id = ?
    `);
    
    const row = stmt.get(id);
    return row ? this.mapRowToMeterReading(row) : null;
  }

  async findByTrimesterAndApartment(trimesterId: number, apartmentId: number): Promise<MeterReading | null> {
    const stmt = this.db.getInstance().prepare(`
      SELECT id, trimester_id, apartment_id, reading_value, entered_at, entered_by
      FROM meter_readings 
      WHERE trimester_id = ? AND apartment_id = ?
    `);
    
    const row = stmt.get(trimesterId, apartmentId);
    return row ? this.mapRowToMeterReading(row) : null;
  }

  async findByTrimester(trimesterId: number): Promise<MeterReading[]> {
    const stmt = this.db.getInstance().prepare(`
      SELECT mr.id, mr.trimester_id, mr.apartment_id, mr.reading_value, mr.entered_at, mr.entered_by
      FROM meter_readings mr
      INNER JOIN apartments a ON mr.apartment_id = a.id
      WHERE mr.trimester_id = ?
      ORDER BY a.display_name
    `);
    
    const rows = stmt.all(trimesterId);
    return rows.map(row => this.mapRowToMeterReading(row));
  }

  async findByApartment(apartmentId: number): Promise<MeterReading[]> {
    const stmt = this.db.getInstance().prepare(`
      SELECT mr.id, mr.trimester_id, mr.apartment_id, mr.reading_value, mr.entered_at, mr.entered_by
      FROM meter_readings mr
      INNER JOIN trimester_records tr ON mr.trimester_id = tr.id
      WHERE mr.apartment_id = ?
      ORDER BY tr.year DESC, tr.trimester_code DESC
    `);
    
    const rows = stmt.all(apartmentId);
    return rows.map(row => this.mapRowToMeterReading(row));
  }

  async update(id: number, data: MeterReadingUpdate): Promise<MeterReading | null> {
    return this.db.transaction((db) => {
      const updates: string[] = [];
      const values: any[] = [];

      if (data.reading_value !== undefined) {
        updates.push('reading_value = ?');
        values.push(data.reading_value);
      }
      if (data.entered_by !== undefined) {
        updates.push('entered_by = ?');
        values.push(data.entered_by);
      }

      if (updates.length === 0) {
        return this.findByIdSync(db, id);
      }

      values.push(id);

      const stmt = db.prepare(`
        UPDATE meter_readings 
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
    const stmt = this.db.getInstance().prepare('DELETE FROM meter_readings WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  async existsForTrimesterAndApartment(trimesterId: number, apartmentId: number): Promise<boolean> {
    const stmt = this.db.getInstance().prepare(`
      SELECT 1 FROM meter_readings 
      WHERE trimester_id = ? AND apartment_id = ?
    `);
    
    return !!stmt.get(trimesterId, apartmentId);
  }

  private mapRowToMeterReading(row: any): MeterReading {
    return {
      id: row.id,
      trimester_id: row.trimester_id,
      apartment_id: row.apartment_id,
      reading_value: String(row.reading_value),
      entered_at: row.entered_at,
      entered_by: row.entered_by,
    };
  }
}