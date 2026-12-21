// Delete documents from a MongoDB collection.

/*
+----------------+-------------------------------------------------------+--------------------------------------------------------------+
| Method         | What it does                                          | Example                                                      |
+----------------+-------------------------------------------------------+--------------------------------------------------------------+
| deleteOne()    | Deletes the first document that matches the filter.   | db.collection('students').deleteOne({ _id: 123 })            |
| deleteMany()   | Deletes all documents that match the filter.          | db.collection('students').deleteMany({ enroll: false })      |
| deletedCount   | Number of documents deleted by the operation.         | result.deletedCount                                          |
+----------------+-------------------------------------------------------+--------------------------------------------------------------+
*/

// Delete the student with _id 123.
const result = await db.collection('students').deleteOne(
    { _id: 123 } // Match the student to delete.
);

// Log how many documents were deleted (0 if no student matched).
console.log(`Deleted ${result.deletedCount} student(s).`);

// Be careful: deleteMany({}) removes every document in the collection.

// -----------------------------------------------------------------------------------

// Put these query operators in the filter passed to deleteOne() or deleteMany().
/*
+----------+--------------------------------------+---------------------------------------------------------+
| Operator | What it does                         | Example filter                                          |
+----------+--------------------------------------+---------------------------------------------------------+
| $eq      | Matches an exact value               | { status: { $eq: 'inactive' } }                         |
| $gt      | Matches values greater than a value  | { age: { $gt: 18 } }                                    |
| $in      | Matches any value in a list          | { status: { $in: ['inactive', 'banned'] } }             |
| $and     | Requires all conditions to match    | { $and: [{ age: { $gte: 18 } }, { enroll: false }] }   |
| $expr    | Compares fields or expressions      | { $expr: { $gt: ['$score', '$passingScore'] } }         |
+----------+--------------------------------------+---------------------------------------------------------+
*/

// Delete students who have grades and whose average grade is below 75.
const lowAverageResult = await db.collection('students').deleteMany({
    $expr: { // Evaluate an expression using each student's document.
        $lt: [ // Match when the calculated average is less than 75.
            { $avg: '$grades' }, // Calculate the average of the student's grades.
            75 // Set the minimum average to keep.
        ]
    }
});

// Show how many students matched and were deleted.
console.log(`Deleted ${lowAverageResult.deletedCount} student(s) with an average below 75.`);