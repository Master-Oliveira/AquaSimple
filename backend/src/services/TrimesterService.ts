import { TrimesterRecordRepository } from '../models/TrimesterRecordRepository';
import { ApartmentRepository } from '../models/ApartmentRepository';
import { 
  TrimesterRecord, 
  TrimesterRecordUpdate,
  TrimesterCode,
  validateTrimesterRecordCreate 
} from '../models/schemas';

export interface TrimesterService {
  createTrimester(data: unknown): Promise<TrimesterRecord>;
  getTrimesterById(id: number): Promise<TrimesterRecord | null>;
  getTrimesterByPeriod(year: number, trimesterCode: TrimesterCode): Promise<TrimesterRecord | null>;
  getAllTrimesters(): Promise<TrimesterRecord[]>;
  updateTrimester(id: number, data: TrimesterRecordUpdate): Promise<TrimesterRecord | null>;
  deleteTrimester(id: number): Promise<boolean>;
  canDeleteTrimester(id: number): Promise<boolean>;
}

export class TrimesterServiceImpl implements TrimesterService {
  constructor(
    private trimesterRepo: TrimesterRecordRepository,
    private apartmentRepo: ApartmentRepository
  ) {}

  async createTrimester(data: unknown): Promise<TrimesterRecord> {
    // Validate input data
    const validatedData = validateTrimesterRecordCreate(data);

    // Check if trimester already exists
    const existing = await this.trimesterRepo.findByYearAndTrimester(
      validatedData.year, 
      validatedData.trimester_code
    );

    if (existing) {
      throw new Error(`Trimester ${validatedData.trimester_code} for year ${validatedData.year} already exists`);
    }

    return await this.trimesterRepo.create(validatedData);
  }

  async getTrimesterById(id: number): Promise<TrimesterRecord | null> {
    if (id <= 0) {
      throw new Error('Invalid trimester ID');
    }

    return await this.trimesterRepo.findById(id);
  }

  async getTrimesterByPeriod(year: number, trimesterCode: TrimesterCode): Promise<TrimesterRecord | null> {
    if (year < 2020) {
      throw new Error('Year must be 2020 or later');
    }

    return await this.trimesterRepo.findByYearAndTrimester(year, trimesterCode);
  }

  async getAllTrimesters(): Promise<TrimesterRecord[]> {
    return await this.trimesterRepo.findAll();
  }

  async updateTrimester(id: number, data: TrimesterRecordUpdate): Promise<TrimesterRecord | null> {
    if (id <= 0) {
      throw new Error('Invalid trimester ID');
    }

    // Check if trimester exists
    const existing = await this.trimesterRepo.findById(id);
    if (!existing) {
      throw new Error('Trimester not found');
    }

    // If changing year/trimester_code, check for conflicts
    if (data.year !== undefined || data.trimester_code !== undefined) {
      const newYear = data.year ?? existing.year;
      const newTrimesterCode = data.trimester_code ?? existing.trimester_code;
      
      const conflict = await this.trimesterRepo.findByYearAndTrimester(newYear, newTrimesterCode);
      if (conflict && conflict.id !== id) {
        throw new Error(`Trimester ${newTrimesterCode} for year ${newYear} already exists`);
      }
    }

    return await this.trimesterRepo.update(id, data);
  }

  async deleteTrimester(id: number): Promise<boolean> {
    if (id <= 0) {
      throw new Error('Invalid trimester ID');
    }

    // Check if trimester can be deleted
    const canDelete = await this.canDeleteTrimester(id);
    if (!canDelete) {
      throw new Error('Cannot delete trimester with existing meter readings or allocations');
    }

    return await this.trimesterRepo.delete(id);
  }

  async canDeleteTrimester(id: number): Promise<boolean> {
    // Check if trimester exists
    const trimester = await this.trimesterRepo.findById(id);
    if (!trimester) {
      return false;
    }

    // For now, we'll allow deletion
    // In the future, we might check for dependent records (meter readings, allocations)
    // We keep the apartmentRepo for future use when implementing these checks
    return true;
  }
}

// Service factory function
export function createTrimesterService(
  trimesterRepo: TrimesterRecordRepository,
  apartmentRepo: ApartmentRepository
): TrimesterService {
  return new TrimesterServiceImpl(trimesterRepo, apartmentRepo);
}