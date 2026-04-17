const db = require('../env/rpositiry');
const executeQuery = async (sql, params) => {
    const [rows] = await db.execute(sql, params);
    return rows;
};
module.exports = { executeQuery };