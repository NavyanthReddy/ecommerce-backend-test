const fs = require('fs').promises;
const path = require('path');

// Helper function to read products from JSON file
const readProductsFile = async () => {
    try {
        const filePath = path.join(__dirname, '../data/products.json');
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading products file:', error);
        return [];
    }
};

// Helper function to write products to JSON file
const writeProductsFile = async (products) => {
    try {
        const filePath = path.join(__dirname, '../data/products.json');
        await fs.writeFile(filePath, JSON.stringify(products, null, 2));
        return true;
    } catch (error) {
        console.error('Error writing products file:', error);
        return false;
    }
};

// 1. GET /products - Return a list of all products
// 3. GET /products?category=Apparel - Filter products by category
exports.getAllProducts = async (req, res) => {
    try {
        const { category } = req.query;
        let products = await readProductsFile();
        
        // Handle category filtering
        if (category) {
            products = products.filter(p => 
                p.category && p.category.toLowerCase() === category.toLowerCase()
            );
        }
        
        res.status(200).json({
            success: true,
            count: products.length,
            category: category || 'all',
            products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching products',
            error: error.message
        });
    }
};

// 2. GET /products/:id - Return a single product by ID
exports.getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const products = await readProductsFile();
        
        const product = products.find(p => p.id === id);
        
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        
        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching product',
            error: error.message
        });
    }
};



// 4. POST /products - Accept a new product and add it to the collection
exports.createProduct = async (req, res) => {
    try {
        const { title, imageUrl, description, price, category } = req.body;
        
        // Data validation
        if (!title || !imageUrl || !description || !price || !category) {
            return res.status(400).json({
                success: false,
                message: 'All fields (title, imageUrl, description, price, category) are required'
            });
        }
        
        // Validate price is a valid number
        if (isNaN(parseFloat(price)) || parseFloat(price) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Price must be a valid positive number'
            });
        }
        
        const products = await readProductsFile();
        
        // Generate a unique ID
        const newId = (Date.now() + Math.random()).toString();
        
        const newProduct = {
            id: newId,
            title,
            imageUrl,
            description,
            price: parseFloat(price).toFixed(2),
            category
        };
        
        products.push(newProduct);
        
        const writeSuccess = await writeProductsFile(products);
        
        if (!writeSuccess) {
            return res.status(500).json({
                success: false,
                message: 'Error saving product to database'
            });
        }
        
        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            product: newProduct
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating product',
            error: error.message
        });
    }
};
