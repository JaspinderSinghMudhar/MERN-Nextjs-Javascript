// Sort and Limit

// Get the 3 most recent orders: Sort by date descending (-1) before limiting
await db.collection('student').find().sort({ createdAt: -1 }).limit(3).toArray();
// -1 Will Pull top 3 or latest added

// Get the 3 highest-marked student: Filter by class VI, sort by marks descending, and take the top 3.
await db.collection('student').find({ class: "VI" }).sort({ marks: -1 }).limit(3).toArray();



// Skip and Limit (Pagination)
await db.collection('student').find().sort({ _id: 1 }).skip(3).limit(3)

// By Passing second Object we limit the data payload
await db.collection('student').find({ role: "Sport" },{ _id: 0, name: 1, email: 1 }).limit(3).toArray();
// The query above returns up to three students with the role "Sport", including only their name and email fields.



// --------------------------------------------------------

// Express Example 
app.get('/api/featured-products', async (req, res) => {
  try {
    const products = await Product.find({ inStock: true })
      .sort({ salesCount: -1 })
      .limit(3);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});