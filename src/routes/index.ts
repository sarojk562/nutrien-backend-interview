import express from 'express'
import { HistogramController } from '../controllers/histogramController'

export function createRouter(controller: HistogramController) {
  const router = express.Router()
  router.get('/:column/histogram', controller.get)
  return router
}
