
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
await db.collection("student").find({}).toArray();

// This will filter out data based on the parameters we setup
// ----------------------------------------------------------

// This will display only the data with name only (Helpfull in limited data Display)
await db.collection("student").find({}, {name:1}).toArray();
// {
//   _id: ObjectId('6af291ffbfd3502542838c6b'),
//   Name: 'Manpreet kaur'
// }


/*
+--------------+---------+--------+-----------------+---------------------------------------------+

| Operator     | MongoDB | Binary | JS Equiv.       | Example Query                               |
+--------------+---------+--------+-----------------+---------------------------------------------+
| In array     | $in     | 1      | arr.includes()  | { status: { $in: ['active', 'pending'] } }  |
| Not in array | $nin    | 0      | !arr.includes() | { status: { $nin: ['banned', 'deleted'] } } |
+--------------+---------+--------+-----------------+---------------------------------------------+
*/

// This will display only the data with name and email
await db.collection("student").find({}, {name:1, age:1}).toArray();
// 0 == False 
// 1 == True

// ----- OR ---------

// This will display only the data which contain the name eqaul to DBMS OR SQL
await db.collection("student").find({course:{$in:["DBMS", "SQL"]}}).toArray();
// $in == In Array 

// This will display only the data which not contain the name eqaul to DBMS OR SQL
await db.collection("student").find({course:{$nin:["DBMS", "SQL"]}}).toArray();
// $nin == Not in Array

