"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const csvRepository_1 = require("../src/repositories/csvRepository");
const path_1 = __importDefault(require("path"));
test('csv repository loads rows and headers from test csv', async () => {
    const csvPath = path_1.default.resolve(__dirname, 'data', 'test.csv');
    const repo = new csvRepository_1.CsvRepository(csvPath);
    await repo.load();
    expect(repo.headers).toEqual(['col1', 'col2']);
    expect(repo.rows.length).toBe(2);
    expect(repo.rows[0].col1).toBe('a');
});
