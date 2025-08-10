# Back-End Developer Test Summary

## Tech Stack
- **Node.js**: JavaScript runtime environment for server-side development
- **Express.js**: Web application framework for building RESTful APIs with middleware support

## How to Run the Project
1. Install dependencies: `npm install --legacy-peer-deps`
2. Start the server: `npm run server` or `node api/server.js`
3. Access the API at: `http://localhost:4001/api/test`

## Sample cURL Requests

### Get All Products
```bash
curl -X GET http://localhost:4001/api/test/products
```

### Get Product by ID
```bash
curl -X GET http://localhost:4001/api/test/products/1
```

### Filter by Category
```bash
curl -X GET "http://localhost:4001/api/test/products?category=Apparel"
```

### Create New Product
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

## Implementation Details
- Created a separate test API route (`/api/test`) to avoid conflicts with existing routes
- Used JSON file-based storage for simplicity and quick setup
- Implemented all required endpoints with proper error handling
- Added data validation for the POST endpoint
- Category filtering is case-insensitive
- Auto-generated unique IDs for new products
