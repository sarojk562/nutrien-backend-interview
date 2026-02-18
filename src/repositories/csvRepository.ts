import fs from 'fs'
import path from 'path'
import csvParser from 'csv-parser'
import { Row } from '../types'

// Repository responsible for loading CSV into memory once at startup.
// It exposes rows and headers for service use. Constructor accepts an
// optional filePath to make testing easy.
export class CsvRepository {
  private _rows: Row[] = []
  private _headers: string[] = []
  constructor(private filePath?: string) {}

  get rows(): Row[] {
    return this._rows
  }

  get headers(): string[] {
    return this._headers
  }

  async load(): Promise<void> {
    const csvPath = this.filePath || path.resolve(process.cwd(), 'src', 'Projection2021.csv')
    if (!fs.existsSync(csvPath)) throw new Error(`CSV file not found: ${csvPath}`)

    return new Promise((resolve, reject) => {
      const rows: Row[] = []
      fs.createReadStream(csvPath)
        .pipe(csvParser())
        .on('headers', (headers: string[]) => {
          this._headers = headers
        })
        .on('data', (data: Row) => rows.push(data))
        .on('end', () => {
          this._rows = rows
          resolve()
        })
        .on('error', (err) => reject(err))
    })
  }
}
