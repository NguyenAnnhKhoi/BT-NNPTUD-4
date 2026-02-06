const express = require('express');
const router = express.Router();

// Sample data - replace with database calls
let products = [
  { id: 1, name: 'Product 1', price: 100, category: 'Electronics' },
  { id: 2, name: 'Product 2', price: 200, category: 'Clothing' },
  { id: 3, name: 'Product 3', price: 150, category: 'Electronics' }
];

// GET all products
router.get('/', (req, res) => {
  const { category, minPrice, maxPrice } = req.query;
  
  let filteredProducts = [...products];
  
  // Filter by category
  if (category) {
    filteredProducts = filteredProducts.filter(p => 
      p.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  // Filter by price range
  if (minPrice) {
    filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
  }
  if (maxPrice) {
    filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
  }
  
  res.json({
    success: true,
    count: filteredProducts.length,
    data: filteredProducts
  });
});

// GET product by ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({ 
      success: false,
      error: 'Product not found' 
    });
  }
  
  res.json({
    success: true,
    data: product
  });
});

// POST create new product
router.post('/', (req, res) => {
  const { name, price, category } = req.body;
  
  if (!name || !price) {
    return res.status(400).json({ 
      success: false,
      error: 'Name and price are required' 
    });
  }
  
  const newProduct = {
    id: products.length + 1,
    name,
    price: parseFloat(price),
    category: category || 'Uncategorized'
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: newProduct
  });
});

// PUT update product
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({ 
      success: false,
      error: 'Product not found' 
    });
  }
  
  const { name, price, category } = req.body;
  
  products[index] = {
    ...products[index],
    ...(name && { name }),
    ...(price && { price: parseFloat(price) }),
    ...(category && { category })
  };
  
  res.json({
    success: true,
    message: 'Product updated successfully',
    data: products[index]
  });
});

// DELETE product
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({ 
      success: false,
      error: 'Product not found' 
    });
  }
  
  const deletedProduct = products.splice(index, 1)[0];
  
  res.json({
    success: true,
    message: 'Product deleted successfully',
    data: deletedProduct
  });
});

module.exports = router;
