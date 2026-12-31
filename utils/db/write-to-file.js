const fs = require('fs')

module.exports = async function ({ data, filePath }) {
    try {
        await fs.promises.writeFile(filePath, data)
    } catch (error) {
        throw new Error(`Error writing to file: ${error}`)
    }
}
