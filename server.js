const express = require('express');
const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Product routes
const productRoutes = require('./routes/productRoutes');

app.use('/products', productRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Product CRUD API is running!');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});