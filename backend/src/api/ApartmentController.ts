import { Request, Response, NextFunction } from 'express';
import { ApartmentRepository } from '../models/ApartmentRepository';
import { 
  ApartmentCreateSchema, 
  ApartmentUpdateSchema 
} from '../models/schemas';
import { z } from 'zod';

export class ApartmentController {
  constructor(private apartmentRepo: ApartmentRepository) {}

  /**
   * GET /api/apartments
   * Get all apartments
   */
  async getAllApartments(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const apartments = await this.apartmentRepo.findAll();
      res.json({
        success: true,
        data: apartments,
        count: apartments.length
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/apartments/active
   * Get active apartments only
   */
  async getActiveApartments(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const apartments = await this.apartmentRepo.findActive();
      res.json({
        success: true,
        data: apartments,
        count: apartments.length
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/apartments/:id
   * Get apartment by ID
   */
  async getApartmentById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid apartment ID'
        });
        return;
      }

      const apartment = await this.apartmentRepo.findById(id);
      
      if (!apartment) {
        res.status(404).json({
          success: false,
          error: 'Apartment not found'
        });
        return;
      }

      res.json({
        success: true,
        data: apartment
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/apartments
   * Create new apartment
   */
  async createApartment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const apartmentData = ApartmentCreateSchema.parse(req.body);
      const apartment = await this.apartmentRepo.create(apartmentData);
      
      res.status(201).json({
        success: true,
        data: apartment,
        message: 'Apartment created successfully'
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          error: 'Validation failed',
          details: error.errors
        });
        return;
      }
      
      next(error);
    }
  }

  /**
   * PUT /api/apartments/:id
   * Update apartment by ID
   */
  async updateApartment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid apartment ID'
        });
        return;
      }

      const updateData = ApartmentUpdateSchema.parse(req.body);
      const apartment = await this.apartmentRepo.update(id, updateData);
      
      if (!apartment) {
        res.status(404).json({
          success: false,
          error: 'Apartment not found'
        });
        return;
      }

      res.json({
        success: true,
        data: apartment,
        message: 'Apartment updated successfully'
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          error: 'Validation failed',
          details: error.errors
        });
        return;
      }
      
      next(error);
    }
  }

  /**
   * DELETE /api/apartments/:id
   * Delete apartment by ID
   */
  async deleteApartment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid apartment ID'
        });
        return;
      }

      const deleted = await this.apartmentRepo.delete(id);
      
      if (!deleted) {
        res.status(404).json({
          success: false,
          error: 'Apartment not found'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Apartment deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/apartments/:id/deactivate
   * Deactivate apartment
   */
  async deactivateApartment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid apartment ID'
        });
        return;
      }

      const success = await this.apartmentRepo.deactivate(id);
      
      if (!success) {
        res.status(404).json({
          success: false,
          error: 'Apartment not found'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Apartment deactivated successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/apartments/:id/activate
   * Activate apartment
   */
  async activateApartment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid apartment ID'
        });
        return;
      }

      const success = await this.apartmentRepo.activate(id);
      
      if (!success) {
        res.status(404).json({
          success: false,
          error: 'Apartment not found'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Apartment activated successfully'
      });
    } catch (error) {
      next(error);
    }
  }
}