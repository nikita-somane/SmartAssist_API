const mysql = require("mysql2/promise");

// =============== DATABASE CONNECTION ===============

let sqlConfig = {
  host: "anuplights.in",
  user: "nikita",
  password: "Nikita@1234",
  database: "SmartCure"
};



const db = mysql.createPool({
  host: sqlConfig.host,
  user: sqlConfig.user,
  password: sqlConfig.password,
  database: sqlConfig.database,
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10, // max idle connections, the default value is the same as `connectionLimit`
  idleTimeout: 120000, // idle connections timeout, in milliseconds, the default value 60000
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  timezone: 'Z', // Set the timezone to UTC (Z for Zulu time)
});
console.log(sqlConfig);
// Make DB available everywhere
global.db = db;

// Test DB connection only
db.query("SELECT 1")
  .then(() => console.log("Database connected successfully."))
  .catch(err => console.log("Database connection failed:\n", err));

module.exports = db;
