"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const histogramService_1 = require("../src/services/histogramService");
const csvRepository_1 = require("../src/repositories/csvRepository");
// Unit test the histogram logic using a fake repository
class FakeRepo extends csvRepository_1.CsvRepository {
    constructor(rowsData, headersData) {
        super('');
        this.rowsData = rowsData;
        this.headersData = headersData;
        this._rows = rowsData;
        this._headers = headersData;
    }
    async load() {
        return Promise.resolve();
    }
}
test('histogram builds correct counts', () => {
    const rows = [
        { A: 'x', B: '1' },
        { A: 'y', B: '1' },
        { A: 'x', B: '2' }
    ];
    const repo = new FakeRepo(rows, ['A', 'B']);
    const svc = new histogramService_1.HistogramService(repo);
    svc.build();
    expect(svc.getHistogram('A')).toEqual({ x: 2, y: 1 });
    expect(svc.getHistogram('B')).toEqual({ '1': 2, '2': 1 });
});
