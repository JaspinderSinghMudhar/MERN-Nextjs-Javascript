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
// Reading a single Entry
db.student.findOne({name:'Jassi'}) // Output only first entry it finds based on the provide query
// Reading multiple entries
db.student.find({}, {name:'Jassi'}) // Output all entries it finds based on the provide query
db.student.find({}) // Output all entries with full data


// MongoDB Node.js Driver
// ------------------------------------------------
// Reading a single Entry
await db.collection('student').findOne({name:'Jassi'}) // Output only first entry it finds based on the provide query
// Reading multiple entries
// .toArray(); will convert the List of Json objects onto a Javascript Array
await db.collection('student').find({}, {name:'Jassi'}).toArray(); // Output all entries it finds based on the provide query
await db.collection('student').find({}).toArray(); // Output all entries with full data