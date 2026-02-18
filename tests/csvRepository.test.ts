import { CsvRepository } from '../src/repositories/csvRepository'
import path from 'path'

test('csv repository loads rows and headers from test csv', async () => {
  const csvPath = path.resolve(__dirname, 'data', 'test.csv')
  const repo = new CsvRepository(csvPath)
  await repo.load()
  expect(repo.headers).toEqual(['col1', 'col2'])
  expect(repo.rows.length).toBe(2)
  expect(repo.rows[0].col1).toBe('a')
})
