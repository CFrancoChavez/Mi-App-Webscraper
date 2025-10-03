const sql = require("mssql");
const config = require('../config.js');

async function getConnection() {
    try {
        const pool = await sql.connect(config);
        return pool;
    } catch (error) {
        console.error("Error al conectar a la base de datos:", error);
        throw error;
    }
}

module.exports = { getConnection };