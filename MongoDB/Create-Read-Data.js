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


// MongoDB Shell
// ------------------------------------------------
// Create a single entry
await db.student.insertOne({
    "name":"Jaspinder Singh",
    "Course":"MongoDB"
})
// Create multiple entries
await db.student.insertMany([
    {"name":"Jaspinder Singh","Course":"MongoDB"},
    {"name":"Dev","Course":"MongoDB"}
])

// MongoDB Node.js Driver
// ------------------------------------------------
// Create a single entry
await db.collection('student').insertOne({
    "name":"Jaspinder Singh",
    "Course":"MongoDB"
})
// Create multiple entries
await db.collection('student').insertMany([
    {"name":"Jaspinder Singh","Course":"MongoDB"},
    {"name":"Dev","Course":"MongoDB"}
])
