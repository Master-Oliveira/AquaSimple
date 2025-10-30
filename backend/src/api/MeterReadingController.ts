import { Request, Response } from 'express';
import { MeterReadingService } from '../services/MeterReadingService';
import { MeterReadingCreate, MeterReadingUpdate } from '../models/schemas';

export class MeterReadingController {
  constructor(private meterReadingService: MeterReadingService) {}

  // POST /api/meter-readings
  async createMeterReading(req: Request, res: Response): Promise<void> {
    try {
      const data: MeterReadingCreate = req.body;
      const meterReading = await this.meterReadingService.createMeterReading(data);
      res.status(201).json({
        success: true,
        data: meterReading,
        message: 'Meter reading created successfully'
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('not found') || error.message.includes('already exists')) {
          res.status(400).json({
            success: false,
            error: error.message
          });
        } else if (error.message.includes('validation')) {
          res.status(422).json({
            success: false,
            error: error.message
          });
        } else {
          res.status(400).json({
            success: false,
            error: error.message
          });
        }
      } else {
        res.status(500).json({
          success: false,
          error: 'Internal server error'
        });
      }
    }
  }

  // GET /api/meter-readings/:id
  async getMeterReadingById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid meter reading ID'
        });
        return;
      }

      const meterReading = await this.meterReadingService.getMeterReadingById(id);
      if (!meterReading) {
        res.status(404).json({
          success: false,
          error: 'Meter reading not found'
        });
        return;
      }

      res.json({
        success: true,
        data: meterReading
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({
          success: false,  
          error: error.message
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'Internal server error'
        });
      }
    }
  }

  // GET /api/meter-readings/trimester/:trimesterId/apartment/:apartmentId
  async getMeterReadingByTrimesterAndApartment(req: Request, res: Response): Promise<void> {
    try {
      const trimesterId = parseInt(req.params.trimesterId);
      const apartmentId = parseInt(req.params.apartmentId);

      if (isNaN(trimesterId) || isNaN(apartmentId)) {
        res.status(400).json({
          success: false,
          error: 'Invalid trimester ID or apartment ID'
        });
        return;
      }

      const meterReading = await this.meterReadingService.getMeterReadingByTrimesterAndApartment(trimesterId, apartmentId);
      if (!meterReading) {
        res.status(404).json({
          success: false,
          error: 'Meter reading not found'
        });
        return;
      }

      res.json({
        success: true,
        data: meterReading
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({
          success: false,
          error: error.message
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'Internal server error'
        });
      }
    }
  }

  // GET /api/meter-readings/trimester/:trimesterId
  async getMeterReadingsByTrimester(req: Request, res: Response): Promise<void> {
    try {
      const trimesterId = parseInt(req.params.trimesterId);
      if (isNaN(trimesterId)) {
        res.status(400).json({
          success: false,
          error: 'Invalid trimester ID'
        });
        return;
      }

      const meterReadings = await this.meterReadingService.getMeterReadingsByTrimester(trimesterId);
      res.json({
        success: true,
        data: meterReadings,
        count: meterReadings.length
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('not found')) {
          res.status(404).json({
            success: false,
            error: error.message
          });
        } else {
          res.status(400).json({
            success: false,
            error: error.message
          });
        }
      } else {
        res.status(500).json({
          success: false,
          error: 'Internal server error'
        });
      }
    }
  }

  // GET /api/meter-readings/apartment/:apartmentId
  async getMeterReadingsByApartment(req: Request, res: Response): Promise<void> {
    try {
      const apartmentId = parseInt(req.params.apartmentId);
      if (isNaN(apartmentId)) {
        res.status(400).json({
          success: false,
          error: 'Invalid apartment ID'
        });
        return;
      }

      const meterReadings = await this.meterReadingService.getMeterReadingsByApartment(apartmentId);
      res.json({
        success: true,
        data: meterReadings,
        count: meterReadings.length
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('not found')) {
          res.status(404).json({
            success: false,
            error: error.message
          });
        } else {
          res.status(400).json({
            success: false,
            error: error.message
          });
        }
      } else {
        res.status(500).json({
          success: false,
          error: 'Internal server error'
        });
      }
    }
  }

  // PUT /api/meter-readings/:id
  async updateMeterReading(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid meter reading ID'
        });
        return;
      }

      const data: MeterReadingUpdate = req.body;
      const meterReading = await this.meterReadingService.updateMeterReading(id, data);
      
      if (!meterReading) {
        res.status(404).json({
          success: false,
          error: 'Meter reading not found'
        });
        return;
      }

      res.json({
        success: true,
        data: meterReading,
        message: 'Meter reading updated successfully'
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('validation')) {
          res.status(422).json({
            success: false,
            error: error.message
          });
        } else {
          res.status(400).json({
            success: false,
            error: error.message
          });
        }
      } else {
        res.status(500).json({
          success: false,
          error: 'Internal server error'
        });
      }
    }
  }

  // DELETE /api/meter-readings/:id
  async deleteMeterReading(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid meter reading ID'
        });
        return;
      }

      const deleted = await this.meterReadingService.deleteMeterReading(id);
      if (!deleted) {
        res.status(404).json({
          success: false,
          error: 'Meter reading not found'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Meter reading deleted successfully'
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({
          success: false,
          error: error.message
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'Internal server error'
        });
      }
    }
  }

  // GET /api/meter-readings/trimester/:trimesterId/status
  async getTrimesterReadingStatus(req: Request, res: Response): Promise<void> {
    try {
      const trimesterId = parseInt(req.params.trimesterId);
      if (isNaN(trimesterId)) {
        res.status(400).json({
          success: false,
          error: 'Invalid trimester ID'
        });
        return;
      }

      const status = await this.meterReadingService.getTrimesterReadingStatus(trimesterId);
      res.json({
        success: true,
        data: status
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('not found')) {
          res.status(404).json({
            success: false,
            error: error.message
          });
        } else {
          res.status(400).json({
            success: false,
            error: error.message
          });
        }
      } else {
        res.status(500).json({
          success: false,
          error: 'Internal server error'
        });
      }
    }
  }

  // GET /api/meter-readings/check/:trimesterId/:apartmentId
  async checkReadingExists(req: Request, res: Response): Promise<void> {
    try {
      const trimesterId = parseInt(req.params.trimesterId);
      const apartmentId = parseInt(req.params.apartmentId);

      if (isNaN(trimesterId) || isNaN(apartmentId)) {
        res.status(400).json({
          success: false,
          error: 'Invalid trimester ID or apartment ID'
        });
        return;
      }

      const exists = await this.meterReadingService.checkReadingExists(trimesterId, apartmentId);
      res.json({
        success: true,
        data: { exists }
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({
          success: false,
          error: error.message
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'Internal server error'
        });
      }
    }
  }
}