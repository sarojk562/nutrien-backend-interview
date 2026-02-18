import { CsvRepository } from '../repositories/csvRepository'
import { Row } from '../types'

// Service responsible for histogram logic.
// Design decision: Stream-based on-demand computation. For each histogram request,
// we iterate through the loaded rows and compute the histogram in a single pass.
// This trades CPU per-request for lower memory footprint and no startup delay.
// For very large datasets, true streaming (reading file per-request) would be considered.
export class HistogramService {
  constructor(private repo: CsvRepository) {}

  // Compute histogram on-demand from loaded rows
  getHistogram(column: string): Record<string, number> {
    const rows: Row[] = this.repo.rows
    const headers = this.repo.headers

    // Validate column exists
    if (!headers.includes(column)) {
      throw new Error(`Unknown column: ${column}`)
    }

    // Build histogram in a single pass over rows
    const histogram: Record<string, number> = {}
    for (const row of rows) {
      const value = row[column] ?? ''
      histogram[value] = (histogram[value] || 0) + 1
    }

    return histogram
  }
}
