# E-commerce Product API Documentation

## Overview
This is a RESTful API for managing products in an e-commerce platform. The API provides endpoints for retrieving, filtering, and creating products.

## Base URL
```
http://localhost:4001/api/test
```

## Tech Stack
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework for Node.js
- **File System**: JSON file-based data storage for simplicity

## How to Run the Project

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Start the server:**
   ```bash
   npm run server
   ```
   or
   ```bash
   node api/server.js
   ```

3. **Access the application:**
   ```
   http://localhost:4001
   ```

## API Endpoints

### 1. Get All Products
**GET** `/products`

Returns a list of all products in the system.

**Response:**
```json
{
  "success": true,
  "count": 8,
  "category": "all",
  "products": [
    {
      "id": "1",
      "title": "Nike Running Shoes",
      "imageUrl": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      "description": "Comfortable running shoes with excellent cushioning and breathable mesh upper.",
      "price": "129.99",
      "category": "Apparel"
    }
  ]
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:4001/api/test/products
```

### 2. Get Product by ID
**GET** `/products/:id`

Returns a single product by its ID.

**Parameters:**
- `id` (string): The unique identifier of the product

**Response:**
```json
{
  "success": true,
  "product": {
    "id": "1",
    "title": "Nike Running Shoes",
    "imageUrl": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    "description": "Comfortable running shoes with excellent cushioning and breathable mesh upper.",
    "price": "129.99",
    "category": "Apparel"
  }
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:4001/api/test/products/1
```

### 3. Filter Products by Category
**GET** `/products?category=Apparel`

Returns products filtered by category.

**Query Parameters:**
- `category` (string): The category to filter by (case-insensitive)

**Response:**
```json
{
  "success": true,
  "count": 3,
  "category": "Apparel",
  "products": [
    {
      "id": "1",
      "title": "Nike Running Shoes",
      "imageUrl": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      "description": "Comfortable running shoes with excellent cushioning and breathable mesh upper.",
      "price": "129.99",
      "category": "Apparel"
    }
  ]
}
```

**cURL Example:**
```bash
curl -X GET "http://localhost:4001/api/test/products?category=Apparel"
```

### 4. Create New Product (Bonus)
**POST** `/products`

Creates a new product and adds it to the collection.

**Request Body:**
```json
{
  "title": "Test Product",
  "imageUrl": "https://example.com/image.jpg",
  "description": "A test product description",
  "price": "99.99",
  "category": "Electronics"
}
```

**Validation Rules:**
- All fields (title, imageUrl, description, price, category) are required
- Price must be a valid positive number

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "product": {
    "id": "1754842602775.8735",
    "title": "Test Product",
    "imageUrl": "https://example.com/image.jpg",
    "description": "A test product description",
    "price": "99.99",
    "category": "Electronics"
  }
}
```

**cURL Example:**
```bash
curl -X POST "http://localhost:4001/api/test/products" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Product",
    "imageUrl": "https://example.com/image.jpg",
    "description": "A test product description",
    "price": "99.99",
    "category": "Electronics"
  }'
```

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "All fields (title, imageUrl, description, price, category) are required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Product not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Error fetching products",
  "error": "Error details"
}
```

## Available Categories
- Apparel
- Electronics
- Home & Kitchen
- Sports

## Data Structure
Each product object contains:
- `id`: Unique identifier (string)
- `title`: Product name (string)
- `imageUrl`: Product image URL (string)
- `description`: Product description (string)
- `price`: Product price (string, formatted as decimal)
- `category`: Product category (string)

## Notes
- The API uses JSON file-based storage for simplicity
- All prices are stored as strings with 2 decimal places
- Category filtering is case-insensitive
- Product IDs are auto-generated using timestamp + random number
- The API includes proper error handling and validation
