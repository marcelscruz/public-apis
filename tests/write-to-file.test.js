const assert = require('node:assert/strict')
const test = require('node:test')
const fs = require('fs')
const os = require('os')
const path = require('path')

const writeToFile = require('../utils/db/write-to-file')

test('writeToFile waits for the write to complete before resolving', async t => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'public-apis-write-to-file-'))
    t.after(() => fs.rmSync(tempDir, { recursive: true, force: true }))

    const filePath = path.join(tempDir, 'resources.json')
    const data = JSON.stringify({
        entries: Array.from({ length: 5000 }, (_, i) => ({ id: i, value: 'x'.repeat(32) })),
    })

    await writeToFile({ data, filePath })

    const actual = fs.readFileSync(filePath, 'utf8')
    assert.equal(
        actual.length,
        data.length,
        `expected ${data.length} bytes written before resolve, got ${actual.length}`
    )
    assert.equal(actual, data)
})

test('writeToFile rejects instead of throwing asynchronously when writing fails', async t => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'public-apis-write-to-file-'))
    t.after(() => fs.rmSync(tempDir, { recursive: true, force: true }))

    const filePath = path.join(tempDir, 'missing-dir', 'resources.json')

    await assert.rejects(() => writeToFile({ data: '{}', filePath }), /ENOENT/)
})
