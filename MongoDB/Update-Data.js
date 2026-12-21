
// Update a document in the database.

/*
+--------------+-----------+--------------------------------+--------------------------------------------------------+
| Category     | Operator  | What it does                   | Express / Mongoose Example                             |
+--------------+-----------+--------------------------------+--------------------------------------------------------+
| Field Update | $set      | Changes a value                | User.updateOne({ _id }, { $set: { name: 'Alex' } })    |
| Field Update | $unset    | Deletes a field                | User.updateOne({ _id }, { $unset: { temp: '' } })      |
| Field Update | $inc      | Adds or subtracts a number     | User.updateOne({ _id }, { $inc: { points: 5 } })       |
| Field Update | $mul      | Multiplies a value             | Item.updateOne({ _id }, { $mul: { price: 2 } })        |
| Field Update | $rename   | Renames a field                | User.updateMany({}, { $rename: { 'old': 'new' } })     |
| Field Update | $min      | Updates if lower               | Game.updateOne({ _id }, { $min: { bestTime: 12 } })    |
| Field Update | $max      | Updates if higher              | Game.updateOne({ _id }, { $max: { highScore: 90 } })   |
+--------------+-----------+--------------------------------+--------------------------------------------------------+
| Array Update | $push     | Adds item (allows duplicate)   | User.updateOne({ _id }, { $push: { tags: 'js' } })     |
| Array Update | $addToSet | Adds item (no duplicates)      | User.updateOne({ _id }, { $addToSet: { tags: 'js' } }) |
| Array Update | $pull     | Removes matching items         | User.updateOne({ _id }, { $pull: { tags: 'js' } })     |
| Array Update | $pullAll  | Removes multiple listed values | User.updateOne({ _id }, { $pullAll: { tags: ['a'] } }) |
| Array Update | $pop      | Removes first (-1) or last (1) | User.updateOne({ _id }, { $pop: { tags: 1 } })         |
+--------------+-----------+--------------------------------+--------------------------------------------------------+
*/

// updateOne()
await db.collection('students').updateOne(
    { name: 'Ali' }, // Find the student named Ali.
    {
        $set: { // Using Prebuild $set function to update the value
            course: 'MongoDB' // Set the course field without replacing other fields.
        }
    }
);


// updateMany()
await db.collection('students').updateMany(
    { enroll: true }, // Only Enroll students will get updated
    {
        $set: {
            Discount: "50%" 
        }
    }
);



// Update the course for the student with numeric _id 123.
await db.collection('students').updateOne(
    { _id: 123 }, // Match the document with this _id.
    { $set: { course: 'Express' } } // Set the course field to "Express".
);
