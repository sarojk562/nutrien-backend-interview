import { Request, Response } from 'express'
import { HistogramService } from '../services/histogramService'

export class HistogramController {
  constructor(private service: HistogramService) {}

  // Handler for GET /:column/histogram
  get = (req: Request, res: Response) => {
    const column = req.params.column
    if (!column) return res.status(400).json({ error: 'column required' })
    try {
      const hist = this.service.getHistogram(column)
      return res.json(hist)
    } catch (err: any) {
      return res.status(400).json({ error: err.message })
    }
  }
}
