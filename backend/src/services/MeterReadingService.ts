import { 
  MeterReading, 
  MeterReadingCreate, 
  MeterReadingUpdate,
  MeterReadingCreateSchema,
  MeterReadingUpdateSchema
} from '../models/schemas';
import { MeterReadingRepository } from '../models/MeterReadingRepository';
import { TrimesterRecordRepository } from '../models/TrimesterRecordRepository';
import { ApartmentRepository } from '../models/ApartmentRepository';

export class MeterReadingService {
  constructor(
    private meterReadingRepository: MeterReadingRepository,
    private trimesterRepository: TrimesterRecordRepository,
    private apartmentRepository: ApartmentRepository
  ) {}

  async createMeterReading(data: MeterReadingCreate): Promise<MeterReading> {
    // Validate input data
    const validatedData = MeterReadingCreateSchema.parse(data);

    // Check if trimester exists
    const trimester = await this.trimesterRepository.findById(validatedData.trimester_id);
    if (!trimester) {
      throw new Error(`Trimester with ID ${validatedData.trimester_id} not found`);
    }

    // Check if apartment exists
    const apartment = await this.apartmentRepository.findById(validatedData.apartment_id);
    if (!apartment) {
      throw new Error(`Apartment with ID ${validatedData.apartment_id} not found`);
    }

    // Check if reading already exists for this trimester and apartment
    const existingReading = await this.meterReadingRepository.findByTrimesterAndApartment(
      validatedData.trimester_id,
      validatedData.apartment_id
    );
    if (existingReading) {
      throw new Error(`Meter reading already exists for apartment ${apartment.display_name} in ${trimester.year} T${trimester.trimester_code}`);
    }

    // Validate reading value is positive
    const readingValue = parseFloat(validatedData.reading_value);
    if (readingValue < 0) {
      throw new Error('Meter reading value must be non-negative');
    }

    return this.meterReadingRepository.create(validatedData);
  }

  async getMeterReadingById(id: number): Promise<MeterReading | null> {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid meter reading ID');
    }

    return this.meterReadingRepository.findById(id);
  }

  async getMeterReadingByTrimesterAndApartment(trimesterId: number, apartmentId: number): Promise<MeterReading | null> {
    if (!Number.isInteger(trimesterId) || trimesterId <= 0) {
      throw new Error('Invalid trimester ID');
    }
    if (!Number.isInteger(apartmentId) || apartmentId <= 0) {
      throw new Error('Invalid apartment ID');
    }

    return this.meterReadingRepository.findByTrimesterAndApartment(trimesterId, apartmentId);
  }

  async getMeterReadingsByTrimester(trimesterId: number): Promise<MeterReading[]> {
    if (!Number.isInteger(trimesterId) || trimesterId <= 0) {
      throw new Error('Invalid trimester ID');
    }

    // Verify trimester exists
    const trimester = await this.trimesterRepository.findById(trimesterId);
    if (!trimester) {
      throw new Error(`Trimester with ID ${trimesterId} not found`);
    }

    return this.meterReadingRepository.findByTrimester(trimesterId);
  }

  async getMeterReadingsByApartment(apartmentId: number): Promise<MeterReading[]> {
    if (!Number.isInteger(apartmentId) || apartmentId <= 0) {
      throw new Error('Invalid apartment ID');
    }

    // Verify apartment exists
    const apartment = await this.apartmentRepository.findById(apartmentId);
    if (!apartment) {
      throw new Error(`Apartment with ID ${apartmentId} not found`);
    }

    return this.meterReadingRepository.findByApartment(apartmentId);
  }

  async updateMeterReading(id: number, data: MeterReadingUpdate): Promise<MeterReading | null> {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid meter reading ID');
    }

    // Validate input data
    const validatedData = MeterReadingUpdateSchema.parse(data);

    // Check if meter reading exists
    const existingReading = await this.meterReadingRepository.findById(id);
    if (!existingReading) {
      return null;
    }

    // Validate reading value if provided
    if (validatedData.reading_value !== undefined) {
      const readingValue = parseFloat(validatedData.reading_value);
      if (readingValue < 0) {
        throw new Error('Meter reading value must be non-negative');
      }
    }

    return this.meterReadingRepository.update(id, validatedData);
  }

  async deleteMeterReading(id: number): Promise<boolean> {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid meter reading ID');
    }

    return this.meterReadingRepository.delete(id);
  }

  async checkReadingExists(trimesterId: number, apartmentId: number): Promise<boolean> {
    if (!Number.isInteger(trimesterId) || trimesterId <= 0) {
      throw new Error('Invalid trimester ID');
    }
    if (!Number.isInteger(apartmentId) || apartmentId <= 0) {
      throw new Error('Invalid apartment ID');
    }

    return this.meterReadingRepository.existsForTrimesterAndApartment(trimesterId, apartmentId);
  }

  async getTrimesterReadingStatus(trimesterId: number): Promise<{
    total_apartments: number;
    readings_entered: number;
    completion_percentage: number;
    missing_apartments: { id: number; display_name: string }[];
  }> {
    if (!Number.isInteger(trimesterId) || trimesterId <= 0) {
      throw new Error('Invalid trimester ID');
    }

    // Verify trimester exists
    const trimester = await this.trimesterRepository.findById(trimesterId);
    if (!trimester) {
      throw new Error(`Trimester with ID ${trimesterId} not found`);
    }

    // Get all apartments
    const allApartments = await this.apartmentRepository.findAll();
    
    // Get readings for this trimester
    const readings = await this.meterReadingRepository.findByTrimester(trimesterId);
    
    // Find apartments with readings
    const apartmentsWithReadings = new Set(readings.map(r => r.apartment_id));
    
    // Find missing apartments
    const missingApartments = allApartments
      .filter(apt => !apartmentsWithReadings.has(apt.id))
      .map(apt => ({ id: apt.id, display_name: apt.display_name }));

    const totalApartments = allApartments.length;
    const readingsEntered = readings.length;
    const completionPercentage = totalApartments > 0 ? Math.round((readingsEntered / totalApartments) * 100) : 0;

    return {
      total_apartments: totalApartments,
      readings_entered: readingsEntered,
      completion_percentage: completionPercentage,
      missing_apartments: missingApartments
    };
  }
}