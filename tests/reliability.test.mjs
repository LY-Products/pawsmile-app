import { test } from 'node:test'
import assert from 'node:assert/strict'
import { csvCell } from '../lib/pawsmile/csv-cell.ts'
for (const value of ['=1+1', '+1', '-1', '@SUM(A1)', '  =1', '\t=1', '\n=1', '\u200b=1', '\ufeff@A1']) {
  test('neutralizes formula '+JSON.stringify(value), () => assert.equal(csvCell(value), '"\''+value+'"'))
}
test('quotes and commas', () => assert.equal(csvCell('a,"b"'), '"a,""b"""'))
test('preserves Korean text', () => assert.equal(csvCell('로만이 양치'), '"로만이 양치"'))
test('preserves empty cell', () => assert.equal(csvCell(''), '""'))
