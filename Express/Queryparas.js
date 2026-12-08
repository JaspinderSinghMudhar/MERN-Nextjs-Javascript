// Query parameters are added after the URL, starting with '?'.

// Example URL: /search?q=jassi

app.get('/search',(req, res)=>{
    const search_q = req.query.q;
    res.send(`This is trhe value added to the Params Q: ${search_q}`)
})

// ---------------------------------------------


// Example URL with multiple query parameters: /search/multiple?q=jassi&category=books&page=2
function handleMultipleSearch(req, res) {
    const { q, category, page } = req.query;
    res.send(`Search: ${q}, Category: ${category}, Page: ${page}`);
}

app.get('/search/multiple', handleMultipleSearch);

// Multiple query parameters are separated by '&'.

