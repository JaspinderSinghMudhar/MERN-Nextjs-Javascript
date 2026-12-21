// Use MongoDB comparison operators to filter data in an Express route: $gt (greater than), $gte (greater than or equal to), $lt (less than), $lte (less than or equal to), $eq (equal to), and $ne (not equal to).


/*
+--------------------------+------------+--------------+--------------------------------------+
| Comparison               | MongoDB    | JS Equiv.    | Example Query                        |
+--------------------------+------------+--------------+--------------------------------------+
| Equal to                 | $eq        | ===          | { age: { $eq: 25 } } or { age: 25 }  |
| Not equal to             | $ne        | !==          | { age: { $ne: 25 } }                 |
| Greater than             | $gt        | >            | { price: { $gt: 100 } }              |
| Greater than or equal to | $gte       | >=           | { price: { $gte: 100 } }             |
| Less than                | $lt        | <            | { price: { $lt: 500 } }              |
| Less than or equal to    | $lte       | <=           | { price: { $lte: 500 } }             |
+--------------------------+------------+--------------+--------------------------------------+
*/



// +
await db.collection('emplyee').find(
    { role: "Devloper" }, // Pull only Developers 
    { salery: {
        $eq: 60000, // Salery Eqaul to 60k (===)
        $ne: 90000, // Salery Not Eqaul to 90k (!==)
        $gte: 60000, // Salery greater Then and equal 60k (>=)
        $gt: 60000, // Salery greater Then and equal 60k (>=)
        $lt: 100000, // Salery Less Then equal 100k (<)
        $lte: 100000 // Salery Less Then equal 100k (<=)
    }}
).limit(3).toArray(); // Only Top 3 and sorted on array list