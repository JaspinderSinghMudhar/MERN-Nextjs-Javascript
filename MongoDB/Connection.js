const { MongoClient } = require('mongodb');
// DB Connect

const DB_URL = process.env.DB_URL;
// DB_URL = mongodb://localhost:27127
 
const client = new MongoClient(DB_URL)
// Making a MongoDB object with the abnme of client

app.get('/projects', async (req, res) => {
  await client.connect();
  // waited to Made connection with DB
  const data = await client.db(process.env.DB_NAME)
  // waited to fetch data from the db (main collection name)
    .collection(process.env.DB_COLLECTION_P)
    // Collection tabel name
    .find()
    // Finding data from that table
    .toArray();
    // Sorting them into a Javascript Array 
  res.json(data)
  // Sen ding that response as Json
})