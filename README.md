# E-commerce Product API - Back-End Developer Test

## Quick Setup

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Start the server:**
   ```bash
   npm run server
   ```

3. **Test the API:**
   ```bash
   # Get all products
   curl -X GET http://localhost:4001/api/test/products
   
   # Get product by ID
   curl -X GET http://localhost:4001/api/test/products/1
   
   # Filter by category
   curl -X GET "http://localhost:4001/api/test/products?category=Apparel"
   
   # Create new product
   curl -X POST "http://localhost:4001/api/test/products" \
     -H "Content-Type: application/json" \
     -d '{"title":"Test Product","imageUrl":"https://example.com/image.jpg","description":"A test product","price":"99.99","category":"Electronics"}'
   ```

## Documentation
- **API Documentation**: See `API_DOCUMENTATION.md`
- **Test Summary**: See `TEST_SUMMARY.md`

## Tech Stack
- Node.js
- Express.js
- JSON file storage

## Features Implemented
✅ All 4 required endpoints  
✅ Data validation  
✅ Error handling  
✅ Category filtering  
✅ RESTful API design
