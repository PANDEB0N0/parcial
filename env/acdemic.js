const mysql = require('mysql2');
const conf = {
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'academic', 
    port: 3306
};
const pool = mysql.createPool(conf);
module.exports = pool.promise();