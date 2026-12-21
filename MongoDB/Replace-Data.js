// Replace a document in a MongoDB collection.

/*
+----------------------+-------------------------------------------------------+---------------------------------------------------------------+
| Feature              | What it does                                          | Example                                                       |
+----------------------+-------------------------------------------------------+---------------------------------------------------------------+
| replaceOne()         | Replaces the first document that matches the filter.  | db.collection('students').replaceOne({ _id: 123 }, document)  |
| Replacement document | Supplies the complete new document; omitted fields    | { _id: 123, name: 'Ali', course: 'MongoDB' }                  |
|                      | are removed from the existing document.               |                                                               |
| upsert: true         | Inserts the replacement if no document matches.       | replaceOne(filter, document, { upsert: true })                |
+----------------------+-------------------------------------------------------+---------------------------------------------------------------+
*/

// Replace the student with _id 123 with this complete document.
// Any existing fields not listed below will be removed.
await db.collection('students').replaceOne(
    { _id: 123 }, // Find the student to replace.
    {
        _id: 123, // Keep the same _id; MongoDB does not allow changing it.
        name: 'Ali',
        course: 'MongoDB',
        enroll: true
    }
);