import express from 'express'
import { CsvRepository } from './repositories/csvRepository'
import { HistogramService } from './services/histogramService'
import { HistogramController } from './controllers/histogramController'
import { createRouter } from './routes'

async function main() {
  const app = express()
  const port = Number(process.env.PORT || 3000)

  // Initialize repository and load CSV once at startup
  const repo = new CsvRepository()
  try {
    await repo.load()
  } catch (err) {
    console.error('Failed to load CSV:', err)
    process.exit(1)
  }

  // Service computes histograms on-demand per request (stream-based approach)
  const service = new HistogramService(repo)
  const controller = new HistogramController(service)
  app.use('/', createRouter(controller))

  app.listen(port, () => console.log(`Listening on ${port}`))
}

main()
