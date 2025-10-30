import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../server';
import { DatabaseManager } from '../db/database';
import type { Application } from 'express';

describe('API Integration Tests', () => {
  let testDb: DatabaseManager;
  let app: Application;

  beforeEach(async () => {
    // Each test gets a fresh in-memory database
    testDb = new DatabaseManager({ path: ':memory:' });
    await testDb.runMigrations();
    
    // Create app with test database
    app = createApp(testDb);
  });

  afterEach(async () => {
    testDb.close();
  });

  describe('Health Check', () => {
    it('should return healthy status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toMatchObject({
        status: 'healthy',
        database: 'connected',
        version: '1.0.0'
      });
    });
  });

  describe('Root Endpoint', () => {
    it('should return API information', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.body).toMatchObject({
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
  });

  describe('Apartments API', () => {
    it('should return empty array for GET /api/apartments', async () => {
      const response = await request(app)
        .get('/api/apartments')
        .expect(200);

      expect(response.body).toMatchObject({
        success: true,
        data: [],
        count: 0
      });
    });

    it('should create a new apartment', async () => {
      const apartmentData = {
        display_name: 'A1',
        contact_email: 'test@example.com',
        active: true
      };

      const response = await request(app)
        .post('/api/apartments')
        .send(apartmentData)
        .expect(201);

      expect(response.body).toMatchObject({
        success: true,
        message: 'Apartment created successfully'
      });
      expect(response.body.data).toMatchObject({
        display_name: 'A1',
        contact_email: 'test@example.com',
        active: true
      });
      expect(response.body.data.id).toBeDefined();
    });
  });

  describe('Trimesters API', () => {
    it('should return empty array for GET /api/trimesters', async () => {
      const response = await request(app)
        .get('/api/trimesters')
        .expect(200);

      expect(response.body).toMatchObject({
        success: true,
        data: [],
        count: 0
      });
    });

    it('should create a new trimester', async () => {
      const trimesterData = {
        year: 2024,
        trimester_code: 'T1',
        gas_cost: '150.00',
        water_heater_cost: '75.50'
      };

      const response = await request(app)
        .post('/api/trimesters')
        .send(trimesterData)
        .expect(201);

      expect(response.body).toMatchObject({
        success: true,
        message: 'Trimester created successfully'
      });
      expect(response.body.data).toMatchObject({
        year: 2024,
        trimester_code: 'T1',
        gas_cost: '150',
        water_heater_cost: '75.5'
      });
      expect(response.body.data.id).toBeDefined();
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for unknown endpoints', async () => {
      const response = await request(app)
        .get('/api/unknown')
        .expect(404);

      expect(response.body).toMatchObject({
        success: false,
        error: 'Endpoint not found'
      });
    });

    it('should handle validation errors for apartment creation', async () => {
      const response = await request(app)
        .post('/api/apartments')
        .send({}) // Empty body should trigger validation error
        .expect(400);

      expect(response.body).toMatchObject({
        success: false
      });
      expect(response.body.error).toBeDefined();
    });
  });
});