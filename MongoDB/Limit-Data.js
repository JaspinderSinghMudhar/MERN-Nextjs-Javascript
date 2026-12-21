const { MongoClient } = require('mongodb');
// Database connection configuration

const DB_URL = process.env.DB_URL;
// MongoDB Atlas connection URL:
// mongodb+srv://<username>:<password>@<cluster-name>.<id>.mongodb.net/<dbname>?retryWrites=true&w=majority
// Local MongoDB connection URL:
// mongodb://<username>:<password>@localhost:27017/<dbname>?authSource=admin

const client = new MongoClient(DB_URL);
// Create a MongoDB client instance.

await client.connect();
  const db = await client.db("school")



// This will display the only 3 results from the DB
await db.collection("student").find().limit(3).toArray();


// Find only 3 from active status students
await db.collection("student").find({ status: "active" }).limit(3).toArray();