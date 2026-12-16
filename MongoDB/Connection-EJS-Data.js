const { MongoClient } = require('mongodb');
// Database connection configuration

const DB_URL = process.env.DB_URL;
// MongoDB Atlas connection URL:
// mongodb+srv://<username>:<password>@<cluster-name>.<id>.mongodb.net/<dbname>?retryWrites=true&w=majority
// Local MongoDB connection URL:
// mongodb://<username>:<password>@localhost:27017/<dbname>?authSource=admin

const client = new MongoClient(DB_URL);
// Create a MongoDB client instance.

app.get('/blog', async (req, res) => {
  await client.connect();
  // Establish a connection to the database.
  const data = await client.db(process.env.DB_NAME)
  // Select the database.
    .collection(process.env.DB_COLLECTION_P)
    // Select the collection.
    .find()
    // Retrieve matching documents.
    .toArray();
    // Convert the documents into a JavaScript array.
    await client.close();
    // Close the MongoDB client connection.
  res.render('blog', { blog: data });
  // Pass the retrieved documents to the blog view.
})