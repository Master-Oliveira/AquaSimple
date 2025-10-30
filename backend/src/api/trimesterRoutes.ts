import { Router } from 'express';
import { TrimesterController } from './TrimesterController';
import { DatabaseManager } from '../db/database';
import { SqliteTrimesterRecordRepository } from '../models/TrimesterRecordRepository';
import { SqliteApartmentRepository } from '../models/ApartmentRepository';
import { TrimesterServiceImpl } from '../services/TrimesterService';

export function createTrimesterRoutes(db: DatabaseManager): Router {
  const router = Router();

  // Create service dependencies
  const trimesterRepo = new SqliteTrimesterRecordRepository(db);
  const apartmentRepo = new SqliteApartmentRepository(db);
  const trimesterService = new TrimesterServiceImpl(trimesterRepo, apartmentRepo);
  const trimesterController = new TrimesterController(trimesterService);

  // Routes
  router.get('/', (req, res, next) => trimesterController.getAllTrimesters(req, res, next));
  router.get('/:id', (req, res, next) => trimesterController.getTrimesterById(req, res, next));
  router.get('/:year/:trimesterCode', (req, res, next) => trimesterController.getTrimesterByPeriod(req, res, next));
  router.post('/', (req, res, next) => trimesterController.createTrimester(req, res, next));
  router.put('/:id', (req, res, next) => trimesterController.updateTrimester(req, res, next));
  router.delete('/:id', (req, res, next) => trimesterController.deleteTrimester(req, res, next));

  return router;
}