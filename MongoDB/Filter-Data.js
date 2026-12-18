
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



// This will display the entire table   
await db.collection("student").find({})

// This will filter out data based on the parameters we setup
// ----------------------------------------------------------

// This will display only the data with name only (Helpfull in limited data Display)
await db.collection("student").find({}, {name:1})
// {
//   _id: ObjectId('6af291ffbfd3502542838c6b'),
//   Name: 'Manpreet kaur'
// }


// This will display only the data with name and email
await db.collection("student").find({}, {name:1, age:1})
// 0 == False 
// 1 == True


// // Returns users sorted by age from oldest to youngest
// -1 == Sorting Numbers 
db.users.find().sort({ age: -1 })
