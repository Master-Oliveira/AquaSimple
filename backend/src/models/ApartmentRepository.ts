import { DatabaseManager } from '../db/database';
import { Apartment, ApartmentCreate, ApartmentUpdate } from './schemas';

export interface ApartmentRepository {
  create(data: ApartmentCreate): Promise<Apartment>;
  findById(id: number): Promise<Apartment | null>;
  findAll(): Promise<Apartment[]>;
  findActive(): Promise<Apartment[]>;
  findByEmail(email: string): Promise<Apartment | null>;
  update(id: number, data: ApartmentUpdate): Promise<Apartment | null>;
  delete(id: number): Promise<boolean>;
  deactivate(id: number): Promise<boolean>;
  activate(id: number): Promise<boolean>;
}

export class SqliteApartmentRepository implements ApartmentRepository {
  constructor(private db: DatabaseManager) {}

  async create(data: ApartmentCreate): Promise<Apartment> {
    return this.db.transaction((db) => {
      const stmt = db.prepare(`
        INSERT INTO apartments (display_name, contact_email, active)
        VALUES (?, ?, ?)
      `);
      
      const result = stmt.run(data.display_name, data.contact_email || null, data.active ? 1 : 0);
      
      if (!result.lastInsertRowid) {
        throw new Error('Failed to create apartment');
      }

      const created = this.findByIdSync(db, Number(result.lastInsertRowid));
      if (!created) {
        throw new Error('Failed to retrieve created apartment');
      }

      return created;
    });
  }

  async findById(id: number): Promise<Apartment | null> {
    return this.findByIdSync(this.db.getInstance(), id);
  }

  private findByIdSync(db: any, id: number): Apartment | null {
    const stmt = db.prepare(`
      SELECT id, display_name, contact_email, active, created_at
      FROM apartments 
      WHERE id = ?
    `);
    
    const row = stmt.get(id);
    return row ? this.mapRowToApartment(row) : null;
  }

  async findAll(): Promise<Apartment[]> {
    const stmt = this.db.getInstance().prepare(`
      SELECT id, display_name, contact_email, active, created_at
      FROM apartments 
      ORDER BY display_name
    `);
    
    const rows = stmt.all();
    return rows.map(row => this.mapRowToApartment(row));
  }

  async findActive(): Promise<Apartment[]> {
    const stmt = this.db.getInstance().prepare(`
      SELECT id, display_name, contact_email, active, created_at
      FROM apartments 
      WHERE active = 1
      ORDER BY display_name
    `);
    
    const rows = stmt.all();
    return rows.map(row => this.mapRowToApartment(row));
  }

  async findByEmail(email: string): Promise<Apartment | null> {
    const stmt = this.db.getInstance().prepare(`
      SELECT id, display_name, contact_email, active, created_at
      FROM apartments 
      WHERE contact_email = ?
    `);
    
    const row = stmt.get(email);
    return row ? this.mapRowToApartment(row) : null;
  }

  async update(id: number, data: ApartmentUpdate): Promise<Apartment | null> {
    return this.db.transaction((db) => {
      const updates: string[] = [];
      const values: any[] = [];

      if (data.display_name !== undefined) {
        updates.push('display_name = ?');
        values.push(data.display_name);
      }
      if (data.contact_email !== undefined) {
        updates.push('contact_email = ?');
        values.push(data.contact_email || null);
      }
      if (data.active !== undefined) {
        updates.push('active = ?');
        values.push(data.active ? 1 : 0);
      }

      if (updates.length === 0) {
        return this.findByIdSync(db, id);
      }

      values.push(id);

      const stmt = db.prepare(`
        UPDATE apartments 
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
    const stmt = this.db.getInstance().prepare('DELETE FROM apartments WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  async deactivate(id: number): Promise<boolean> {
    const stmt = this.db.getInstance().prepare('UPDATE apartments SET active = 0 WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  async activate(id: number): Promise<boolean> {
    const stmt = this.db.getInstance().prepare('UPDATE apartments SET active = 1 WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  private mapRowToApartment(row: any): Apartment {
    return {
      id: row.id,
      display_name: row.display_name,
      contact_email: row.contact_email || undefined,
      active: Boolean(row.active),
      created_at: row.created_at,
    };
  }
}