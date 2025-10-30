import { Router } from 'express';
import { MeterReadingController } from './MeterReadingController';
import { MeterReadingService } from '../services/MeterReadingService';
import { SqliteMeterReadingRepository } from '../models/MeterReadingRepository';
import { SqliteTrimesterRecordRepository } from '../models/TrimesterRecordRepository';
import { SqliteApartmentRepository } from '../models/ApartmentRepository';
import { DatabaseManager } from '../db/database';

export function createMeterReadingRoutes(db: DatabaseManager): Router {
  const router = Router();

  // Create repositories
  const meterReadingRepository = new SqliteMeterReadingRepository(db);
  const trimesterRepository = new SqliteTrimesterRecordRepository(db);
  const apartmentRepository = new SqliteApartmentRepository(db);

  // Create service
  const meterReadingService = new MeterReadingService(
    meterReadingRepository,
    trimesterRepository,
    apartmentRepository
  );

  // Create controller
  const controller = new MeterReadingController(meterReadingService);

  // Define routes
  router.post('/', (req, res) => controller.createMeterReading(req, res));
  router.get('/:id', (req, res) => controller.getMeterReadingById(req, res));
  router.get('/trimester/:trimesterId/apartment/:apartmentId', (req, res) => 
    controller.getMeterReadingByTrimesterAndApartment(req, res)
  );
  router.get('/trimester/:trimesterId', (req, res) => 
    controller.getMeterReadingsByTrimester(req, res)
  );
  router.get('/apartment/:apartmentId', (req, res) => 
    controller.getMeterReadingsByApartment(req, res)
  );
  router.put('/:id', (req, res) => controller.updateMeterReading(req, res));
  router.delete('/:id', (req, res) => controller.deleteMeterReading(req, res));
  router.get('/trimester/:trimesterId/status', (req, res) => 
    controller.getTrimesterReadingStatus(req, res)
  );
  router.get('/check/:trimesterId/:apartmentId', (req, res) => 
    controller.checkReadingExists(req, res)
  );

  return router;
}