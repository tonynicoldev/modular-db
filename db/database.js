const mysql = require('mysql2/promise'); // Load the promise lib
let pool // pool has file scope

function createConnectionPool() {
  const connectionObj = {
    host: process.env.HOST_NAME,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    port: process.env.MYSQL_CONTAINER_PORT
  }

  // Add database specific config info
  connectionObj.waitForConnections = true; // If pool empty,  queue requests
  connectionObj.connectionLimit = 10;      // Max concurrent connections - all created immediately 
  connectionObj.queueLimit = 0;            // If queuing, drop requests beyond this. 0=infinity
  pool = mysql.createPool(connectionObj);
}

// General query function to avoid having one for every query
async function queryDatabase(query, params = []) {
  let connection;
  try {
    connection = await pool.getConnection() // Get a connection from the pool. Wait for it to return
    const [rows] = await connection.execute(query, params) // Execute the query. Deconstruct array to just get the rows
    return rows
  } catch (err) {
    throw err;
  } finally {
    if (connection) connection.release() // Release the connection back to the pool regardless of success or failure
  }
}

// Do a simple query to see if there is a response indicating that the database has started and is ready
async function isConnected() {
  try {
    const result = await queryDatabase('SELECT 1')
    console.log(`Database connection successful`)
    return true

  } catch (err) {
    console.error('Database connection FAILED:', err.message)
    await pool.end() // Close all pool connections and wait until complete
    return false
  }
}

// Just get all rows from the name table
async function getNames() {
  try {
    const results = await queryDatabase('SELECT * FROM name');
    return results;

  } catch (err) {
    console.error('Error in running queries:', err.message);
    throw err;
  }
}

// Calculate the average age of the class members just for the sake of demo
async function getMeanAge() {
  try {
    const [result] = await queryDatabase('SELECT ROUND(AVG(age),1) AS total_age FROM name');
    return result.total_age;
  } catch (err) {
    throw err;
  }
}

// Export an object to make all relevant functions available - not all of them
// queryDatabase is a private function for use in this file only so not exported
module.exports = {
  createConnectionPool,
  isConnected,
  getNames,
  getMeanAge,
}