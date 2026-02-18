import { HistogramService } from '../src/services/histogramService'
import { CsvRepository } from '../src/repositories/csvRepository'

// Unit test the histogram logic using a fake csv repository
class FakeRepo extends CsvRepository {
  constructor(public rowsData: any[], public headersData: string[]) {
    super('')
    ;(this as any)._rows = rowsData
    ;(this as any)._headers = headersData
  }
  async load(): Promise<void> {
    return Promise.resolve()
  }
}

test('histogram computes correct counts on-demand', () => {
  const rows = [
    { A: 'x', B: '1' },
    { A: 'y', B: '1' },
    { A: 'x', B: '2' }
  ]
  const repo = new FakeRepo(rows, ['A', 'B'])
  const svc = new HistogramService(repo)

  expect(svc.getHistogram('A')).toEqual({ x: 2, y: 1 })
  expect(svc.getHistogram('B')).toEqual({ '1': 2, '2': 1 })
})
