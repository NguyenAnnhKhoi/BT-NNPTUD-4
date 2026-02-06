const express = require('express');
const router = express.Router();

// Sample categories data
let categories = [
  {
    id: 7,
    name: "Clothes",
    slug: "clothes",
    image: "https://i.imgur.com/QkIa5tT.jpeg",
    creationAt: "2026-02-05T16:51:34.000Z",
    updatedAt: "2026-02-05T16:51:34.000Z"
  },
  {
    id: 8,
    name: "Electronics",
    slug: "electronics",
    image: "https://i.imgur.com/ZANVnHE.jpeg",
    creationAt: "2026-02-05T16:51:35.000Z",
    updatedAt: "2026-02-05T16:51:35.000Z"
  },
  {
    id: 9,
    name: "Furniture",
    slug: "furniture",
    image: "https://i.imgur.com/Qphac99.jpeg",
    creationAt: "2026-02-05T16:51:36.000Z",
    updatedAt: "2026-02-05T16:51:36.000Z"
  },
  {
    id: 10,
    name: "Shoes",
    slug: "shoes",
    image: "https://i.imgur.com/qNOjJje.jpeg",
    creationAt: "2026-02-05T16:51:36.000Z",
    updatedAt: "2026-02-05T16:51:36.000Z"
  },
  {
    id: 11,
    name: "Miscellaneous",
    slug: "miscellaneous",
    image: "https://i.imgur.com/BG8J0Fj.jpg",
    creationAt: "2026-02-05T16:51:37.000Z",
    updatedAt: "2026-02-05T16:51:37.000Z"
  },
  {
    id: 13,
    name: "gargantilla",
    slug: "gargantilla",
    image: "https://firebasestorage.googleapis.com/v0/b/pruebasalejandro-597ed.firebasestorage.app/o/gargantilla.jpg?alt=media&token=6bbf8234-5112-4ca8-b130-5e49ed1f3140",
    creationAt: "2026-02-05T21:09:36.000Z",
    updatedAt: "2026-02-05T21:09:36.000Z"
  },
  {
    id: 15,
    name: "category_B",
    slug: "category-b",
    image: "https://pravatar.cc/",
    creationAt: "2026-02-05T22:04:27.000Z",
    updatedAt: "2026-02-05T22:04:27.000Z"
  },
  {
    id: 16,
    name: "string",
    slug: "string",
    image: "https://pravatar.cc/",
    creationAt: "2026-02-05T22:04:28.000Z",
    updatedAt: "2026-02-05T22:04:28.000Z"
  },
  {
    id: 17,
    name: "Anillos",
    slug: "anillos",
    image: "https://firebasestorage.googleapis.com/v0/b/pruebasalejandro-597ed.firebasestorage.app/o/Anillos.jpg?alt=media&token=b7de8064-d4eb-4680-a4e2-ad917838c6c8",
    creationAt: "2026-02-06T02:40:20.000Z",
    updatedAt: "2026-02-06T02:40:20.000Z"
  },
  {
    id: 18,
    name: "Testing Category",
    slug: "testing-category",
    image: "https://placeimg.com/640/480/any",
    creationAt: "2026-02-06T06:04:54.000Z",
    updatedAt: "2026-02-06T06:04:54.000Z"
  }
];

// Sample products data with categoryId
let products = [
  {
    id: 1,
    name: "Laptop Dell XPS",
    price: 1200,
    categoryId: 8,
    description: "High performance laptop",
    images: ["https://i.imgur.com/QkIa5tT.jpeg"],
    creationAt: "2026-02-05T16:51:34.000Z",
    updatedAt: "2026-02-05T16:51:34.000Z"
  },
  {
    id: 2,
    name: "iPhone 15 Pro",
    price: 999,
    categoryId: 8,
    description: "Latest iPhone model",
    images: ["https://i.imgur.com/QkIa5tT.jpeg"],
    creationAt: "2026-02-05T16:51:34.000Z",
    updatedAt: "2026-02-05T16:51:34.000Z"
  },
  {
    id: 3,
    name: "T-Shirt Nike",
    price: 50,
    categoryId: 7,
    description: "Comfortable cotton t-shirt",
    images: ["https://i.imgur.com/QkIa5tT.jpeg"],
    creationAt: "2026-02-05T16:51:34.000Z",
    updatedAt: "2026-02-05T16:51:34.000Z"
  },
  {
    id: 4,
    name: "Jeans Levi's",
    price: 80,
    categoryId: 7,
    description: "Classic blue jeans",
    images: ["https://i.imgur.com/QkIa5tT.jpeg"],
    creationAt: "2026-02-05T16:51:34.000Z",
    updatedAt: "2026-02-05T16:51:34.000Z"
  },
  {
    id: 5,
    name: "Office Chair",
    price: 150,
    categoryId: 9,
    description: "Ergonomic office chair",
    images: ["https://i.imgur.com/QkIa5tT.jpeg"],
    creationAt: "2026-02-05T16:51:34.000Z",
    updatedAt: "2026-02-05T16:51:34.000Z"
  },
  {
    id: 6,
    name: "Nike Air Max",
    price: 120,
    categoryId: 10,
    description: "Comfortable running shoes",
    images: ["https://i.imgur.com/qNOjJje.jpeg"],
    creationAt: "2026-02-05T16:51:34.000Z",
    updatedAt: "2026-02-05T16:51:34.000Z"
  }
];

// Helper function to generate slug from name
const generateSlug = (name) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

/**
 * GET /api/v1/categories
 * Lấy tất cả categories, có thể lọc theo name
 */
router.get('/', (req, res) => {
  try {
    const { name } = req.query;
    
    let filteredCategories = [...categories];
    
    // Lọc theo name nếu có
    if (name) {
      filteredCategories = filteredCategories.filter(cat =>
        cat.name.toLowerCase().includes(name.toLowerCase())
      );
    }
    
    res.json({
      success: true,
      count: filteredCategories.length,
      data: filteredCategories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error fetching categories',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/categories/:id
 * Lấy category theo ID
 */
router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const category = categories.find(cat => cat.id === id);
    
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }
    
    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error fetching category',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/categories/slug/:slug
 * Lấy category theo slug
 */
router.get('/slug/:slug', (req, res) => {
  try {
    const { slug } = req.params;
    const category = categories.find(cat => cat.slug === slug);
    
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Category not found with this slug'
      });
    }
    
    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error fetching category',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/categories/:id/products
 * Lấy tất cả products thuộc category có id tương ứng
 */
router.get('/:id/products', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    // Kiểm tra category có tồn tại không
    const category = categories.find(cat => cat.id === id);
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }
    
    // Lấy tất cả products có categoryId tương ứng
    const categoryProducts = products.filter(product => product.categoryId === id);
    
    res.json({
      success: true,
      category: category.name,
      count: categoryProducts.length,
      data: categoryProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error fetching products',
      message: error.message
    });
  }
});

/**
 * POST /api/v1/categories
 * Tạo category mới
 */
router.post('/', (req, res) => {
  try {
    const { name, image } = req.body;
    
    // Validation
    if (!name) {
      return res.status(400).json({
        success: false,
        error: 'Name is required'
      });
    }
    
    // Check if category name already exists
    const existingCategory = categories.find(cat =>
      cat.name.toLowerCase() === name.toLowerCase()
    );
    
    if (existingCategory) {
      return res.status(409).json({
        success: false,
        error: 'Category with this name already exists'
      });
    }
    
    // Tạo category mới
    const newCategory = {
      id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
      name,
      slug: generateSlug(name),
      image: image || "https://i.imgur.com/QkIa5tT.jpeg",
      creationAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    categories.push(newCategory);
    
    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: newCategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error creating category',
      message: error.message
    });
  }
});

/**
 * PUT /api/v1/categories/:id
 * Cập nhật category
 */
router.put('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, image } = req.body;
    
    const index = categories.findIndex(cat => cat.id === id);
    
    if (index === -1) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }
    
    // Check if new name already exists (excluding current category)
    if (name) {
      const existingCategory = categories.find(cat =>
        cat.id !== id && cat.name.toLowerCase() === name.toLowerCase()
      );
      
      if (existingCategory) {
        return res.status(409).json({
          success: false,
          error: 'Category with this name already exists'
        });
      }
    }
    
    // Cập nhật category
    categories[index] = {
      ...categories[index],
      ...(name && { name, slug: generateSlug(name) }),
      ...(image && { image }),
      updatedAt: new Date().toISOString()
    };
    
    res.json({
      success: true,
      message: 'Category updated successfully',
      data: categories[index]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error updating category',
      message: error.message
    });
  }
});

/**
 * DELETE /api/v1/categories/:id
 * Xóa category
 */
router.delete('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const index = categories.findIndex(cat => cat.id === id);
    
    if (index === -1) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }
    
    // Check if category has products
    const categoryProducts = products.filter(product => product.categoryId === id);
    if (categoryProducts.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete category with existing products',
        productsCount: categoryProducts.length
      });
    }
    
    const deletedCategory = categories.splice(index, 1)[0];
    
    res.json({
      success: true,
      message: 'Category deleted successfully',
      data: deletedCategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error deleting category',
      message: error.message
    });
  }
});

module.exports = router;
