import { Router } from 'express';
import { ApartmentController } from './ApartmentController';
import { DatabaseManager } from '../db/database';
import { SqliteApartmentRepository } from '../models/ApartmentRepository';

export function createApartmentRoutes(db: DatabaseManager): Router {
  const router = Router();

  // Create service dependencies
  const apartmentRepo = new SqliteApartmentRepository(db);
  const apartmentController = new ApartmentController(apartmentRepo);

  // Routes
  router.get('/', (req, res, next) => apartmentController.getAllApartments(req, res, next));
  router.get('/active', (req, res, next) => apartmentController.getActiveApartments(req, res, next));
  router.get('/:id', (req, res, next) => apartmentController.getApartmentById(req, res, next));
  router.post('/', (req, res, next) => apartmentController.createApartment(req, res, next));
  router.put('/:id', (req, res, next) => apartmentController.updateApartment(req, res, next));
  router.delete('/:id', (req, res, next) => apartmentController.deleteApartment(req, res, next));
  router.patch('/:id/deactivate', (req, res, next) => apartmentController.deactivateApartment(req, res, next));
  router.patch('/:id/activate', (req, res, next) => apartmentController.activateApartment(req, res, next));

  return router;
}