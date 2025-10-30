import { Request, Response, NextFunction } from 'express';
import { TrimesterService } from '../services/TrimesterService';
import { 
  TrimesterRecordUpdateSchema,
  TrimesterCodeSchema 
} from '../models/schemas';
import { z } from 'zod';

export class TrimesterController {
  constructor(private trimesterService: TrimesterService) {}

  /**
   * GET /api/trimesters
   * Get all trimesters
   */
  async getAllTrimesters(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const trimesters = await this.trimesterService.getAllTrimesters();
      res.json({
        success: true,
        data: trimesters,
        count: trimesters.length
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/trimesters/:id
   * Get trimester by ID
   */
  async getTrimesterById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid trimester ID'
        });
        return;
      }

      const trimester = await this.trimesterService.getTrimesterById(id);
      
      if (!trimester) {
        res.status(404).json({
          success: false,
          error: 'Trimester not found'
        });
        return;
      }

      res.json({
        success: true,
        data: trimester
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/trimesters/:year/:trimesterCode
   * Get trimester by year and trimester code
   */
  async getTrimesterByPeriod(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const year = parseInt(req.params.year, 10);
      const trimesterCode = TrimesterCodeSchema.parse(req.params.trimesterCode);

      if (isNaN(year)) {
        res.status(400).json({
          success: false,
          error: 'Invalid year'
        });
        return;
      }

      const trimester = await this.trimesterService.getTrimesterByPeriod(year, trimesterCode);
      
      if (!trimester) {
        res.status(404).json({
          success: false,
          error: 'Trimester not found'
        });
        return;
      }

      res.json({
        success: true,
        data: trimester
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          error: 'Invalid trimester code',
          details: error.errors
        });
        return;
      }
      next(error);
    }
  }

  /**
   * POST /api/trimesters
   * Create new trimester
   */
  async createTrimester(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const trimester = await this.trimesterService.createTrimester(req.body);
      
      res.status(201).json({
        success: true,
        data: trimester,
        message: 'Trimester created successfully'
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
      
      if (error instanceof Error && error.message.includes('already exists')) {
        res.status(409).json({
          success: false,
          error: error.message
        });
        return;
      }
      
      next(error);
    }
  }

  /**
   * PUT /api/trimesters/:id
   * Update trimester by ID
   */
  async updateTrimester(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid trimester ID'
        });
        return;
      }

      // Validate update data
      const updateData = TrimesterRecordUpdateSchema.parse(req.body);
      
      const trimester = await this.trimesterService.updateTrimester(id, updateData);
      
      if (!trimester) {
        res.status(404).json({
          success: false,
          error: 'Trimester not found'
        });
        return;
      }

      res.json({
        success: true,
        data: trimester,
        message: 'Trimester updated successfully'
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
      
      if (error instanceof Error && error.message.includes('already exists')) {
        res.status(409).json({
          success: false,
          error: error.message
        });
        return;
      }
      
      next(error);
    }
  }

  /**
   * DELETE /api/trimesters/:id
   * Delete trimester by ID
   */
  async deleteTrimester(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid trimester ID'
        });
        return;
      }

      const deleted = await this.trimesterService.deleteTrimester(id);
      
      if (!deleted) {
        res.status(404).json({
          success: false,
          error: 'Trimester not found'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Trimester deleted successfully'
      });
    } catch (error) {
      if (error instanceof Error && error.message.includes('Cannot delete')) {
        res.status(409).json({
          success: false,
          error: error.message
        });
        return;
      }
      
      next(error);
    }
  }
}