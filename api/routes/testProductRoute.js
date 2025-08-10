const express = require('express');
const { 
    getAllProducts, 
    getProductById, 
    createProduct 
} = require('../controllers/testProductController');

const router = express.Router();

// 1. GET /products - Return a list of all products
router.get('/products', getAllProducts);

// 2. GET /products/:id - Return a single product by ID
router.get('/products/:id', getProductById);

// 3. GET /products?category=Apparel - Filter products by category
// This is handled by the getAllProducts function with query parameter

// 4. POST /products - Accept a new product and add it to the collection
router.post('/products', createProduct);

module.exports = router;
