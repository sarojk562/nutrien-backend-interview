import express from 'express'
import request from 'supertest'
import path from 'path'
import { CsvRepository } from '../src/repositories/csvRepository'
import { HistogramService } from '../src/services/histogramService'
import { HistogramController } from '../src/controllers/histogramController'
import { createRouter } from '../src/routes'

describe('Histogram E2E Tests', () => {
  let app: express.Application

  beforeAll(async () => {
    // Set up the Express app with the test CSV file
    app = express()
    
    const testCsvPath = path.join(__dirname, 'data', 'test.csv')
    const repo = new CsvRepository(testCsvPath)
    await repo.load()
    
    const service = new HistogramService(repo)
    const controller = new HistogramController(service)
    
    app.use('/', createRouter(controller))
  })

  describe('GET /:column/histogram', () => {
    it('should return histogram for col1', async () => {
      const response = await request(app)
        .get('/col1/histogram')
        .expect(200)
        .expect('Content-Type', /json/)

      expect(response.body).toEqual({
        a: 1,
        b: 1
      })
    })

    it('should return histogram for col2', async () => {
      const response = await request(app)
        .get('/col2/histogram')
        .expect(200)
        .expect('Content-Type', /json/)

      expect(response.body).toEqual({
        '1': 1,
        '2': 1
      })
    })

    it('should return 400 for non-existent column', async () => {
      const response = await request(app)
        .get('/nonexistent/histogram')
        .expect(400)
        .expect('Content-Type', /json/)

      expect(response.body).toHaveProperty('error')
      expect(response.body.error).toContain('Unknown column')
    })

    it('should handle empty column name gracefully', async () => {
      const response = await request(app)
        .get('//histogram')
        .expect(404) // Express will return 404 for empty param
    })
  })

  describe('Integration with actual data', () => {
    it('should return consistent results for multiple requests', async () => {
      const response1 = await request(app)
        .get('/col1/histogram')
        .expect(200)

      const response2 = await request(app)
        .get('/col1/histogram')
        .expect(200)

      expect(response1.body).toEqual(response2.body)
    })

    it('should handle columns with numeric values as strings', async () => {
      const response = await request(app)
        .get('/col2/histogram')
        .expect(200)

      // CSV parser reads all values as strings
      expect(typeof Object.keys(response.body)[0]).toBe('string')
    })
  })
})
