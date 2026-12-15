const express = require('express')
const app = express()
const path = require('path')
const {createConnectionPool, isConnected} = require('./db/database.js')                 // Import object containing db methods
const namesRouter = require('./routes/namesRouter');   // Import the router object
const systemRouter = require('./routes/systemRouter'); // Import the router object

require('dotenv').config({ path: path.resolve(__dirname, '.env') }); // Load .env vars into the process environment
const PORT = process.env.PORT || 4000;  // Read the env var if it's there, else assign 4000


// Awaiting database connection to show database is up so await before mounting routes
async function main() {
  createConnectionPool();
  const connected = await isConnected();
  if (!connected ) process.exit(1)  // Kill the app if connection fails

  app.use('/api/names', namesRouter);    // Mount the namesRouter and bind to mount path / base path
  app.use('/api/system', systemRouter);  

  app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
}

main(); // Start bootstrap code
