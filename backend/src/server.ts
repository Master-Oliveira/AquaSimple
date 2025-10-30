import express from 'express';
import cors from 'cors';
import { DatabaseManager, initializeDatabase, getDatabase } from './db/database';
import { createTrimesterRoutes } from './api/trimesterRoutes';
import { createApartmentRoutes } from './api/apartmentRoutes';
import { createMeterReadingRoutes } from './api/meterReadingRoutes';

export function createApp(database?: DatabaseManager): express.Application {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Initialize database
  const db = database || getDatabase();

  // Health check endpoint
  app.get('/health', async (_req, res) => {
    try {
      // Test database connection
      const testQuery = db.getInstance().prepare('SELECT 1 as test').get();
      
      res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        database: testQuery ? 'connected' : 'disconnected',
        version: '1.0.0'
      });
    } catch (error) {
      res.status(500).json({
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // API Routes
  app.use('/api/trimesters', createTrimesterRoutes(db));
  app.use('/api/apartments', createApartmentRoutes(db));
  app.use('/api/meter-readings', createMeterReadingRoutes(db));

  // Root endpoint
  app.get('/', (_req, res) => {
    res.json({
      message: 'Apartment Hot Water Cost Allocation API',
      version: '1.0.0',
      endpoints: {
        health: '/health',
        trimesters: '/api/trimesters',
        apartments: '/api/apartments',
        meterReadings: '/api/meter-readings'
      }
    });
  });

  // Error handling middleware
  app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  });

  // 404 handler
  app.use('*', (_req, res) => {
    res.status(404).json({
      success: false,
      error: 'Endpoint not found'
    });
  });

  return app;
}

// Create the default app instance for testing
const app = createApp();

// Start server only if this file is run directly
if (require.main === module) {
  const PORT = process.env.PORT || 3001;
  let server: any;
  
  // Initialize database first, then start server
  initializeDatabase()
    .then(() => {
      server = app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
        console.log(`📊 Health check: http://localhost:${PORT}/health`);
        console.log(`📝 API Documentation:`);
        console.log(`   - Trimesters: http://localhost:${PORT}/api/trimesters`);
        console.log(`   - Apartments: http://localhost:${PORT}/api/apartments`);
        console.log(`   - Meter Readings: http://localhost:${PORT}/api/meter-readings`);
        console.log(`💾 Database initialized successfully`);
      });

      // Graceful shutdown
      process.on('SIGTERM', () => {
        console.log('SIGTERM received, shutting down gracefully');
        if (server) {
          server.close(() => {
            console.log('Server closed');
            process.exit(0);
          });
        }
      });

      process.on('SIGINT', () => {
        console.log('SIGINT received, shutting down gracefully');
        if (server) {
          server.close(() => {
            console.log('Server closed');
            process.exit(0);
          });
        }
      });
    })
    .catch((error) => {
      console.error('Failed to initialize database:', error);
      process.exit(1);
    });
}

export default app;