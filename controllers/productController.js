// In-memory storage
let products = [];
let nextId = 1;

// 1. Create a product
const createProduct = (req, res) => {
    const { name, price, description } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
            message: 'Product name is required'
        });
    }

    if (price === undefined || typeof price !== 'number' ||
        !Number.isFinite(price) || price < 0) {
        return res.status(400).json({
            message: 'A valid product price is required'
        });
    }

    const newProduct = {
        id: nextId++,
        name: name.trim(),
        price,
        description: description || ''
    };

    products.push(newProduct);

    res.status(201).json({
        message: 'Product created successfully',
        product: newProduct
    });
};

// 2. Get all products
const getAllProducts = (req, res) => {
    res.status(200).json({
        message: 'Products retrieved successfully',
        products
    });
};

// 3. Get a product by ID
const getProductById = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: 'Invalid product ID'
        });
    }

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.status(200).json({
        message: 'Product retrieved successfully',
        product
    });
};

// 4. Update a product
const updateProduct = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: 'Invalid product ID'
        });
    }

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const { name, price, description } = req.body;

    if (name !== undefined &&
        (typeof name !== 'string' || !name.trim())) {
        return res.status(400).json({
            message: 'Product name must be a non-empty string'
        });
    }

    if (price !== undefined &&
        (typeof price !== 'number' ||
         !Number.isFinite(price) || price < 0)) {
        return res.status(400).json({
            message: 'Price must be a valid non-negative number'
        });
    }

    if (description !== undefined &&
        typeof description !== 'string') {
        return res.status(400).json({
            message: 'Description must be a string'
        });
    }

    if (name !== undefined) product.name = name.trim();
    if (price !== undefined) product.price = price;
    if (description !== undefined) product.description = description;

    res.status(200).json({
        message: 'Product updated successfully',
        product
    });
};

// 5. Delete a product
const deleteProduct = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: 'Invalid product ID'
        });
    }

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.status(200).json({
        message: 'Product deleted successfully',
        product: deletedProduct
    });
};

// Export controller functions
module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};