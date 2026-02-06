// API Base URL - thay đổi theo API của bạn
const API_BASE_URL = 'https://api.escuelajs.co/api/v1';

/**
 * Lấy tất cả categories, có thể lọc theo name
 * @param {string} name - (Optional) Tên category để lọc
 * @returns {Promise<Array>} Danh sách tất cả categories hoặc categories đã lọc
 */
async function getAll(name = null) {
  try {
    const response = await fetch(`${API_BASE_URL}/categories`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    let data = await response.json();
    
    // Lọc theo name nếu có
    if (name) {
      data = data.filter(cat => 
        cat.name.toLowerCase().includes(name.toLowerCase())
      );
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching all categories:', error);
    throw error;
  }
}

/**
 * Lấy category theo ID
 * @param {number} id - ID của category
 * @returns {Promise<Object>} Thông tin category
 */
async function getByID(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching category with ID ${id}:`, error);
    throw error;
  }
}

/**
 * Lấy category theo slug
 * @param {string} slug - Slug của category
 * @returns {Promise<Object|null>} Thông tin category hoặc null nếu không tìm thấy
 */
async function getBySlug(slug) {
  try {
    // Lấy tất cả categories và tìm theo slug
    const categories = await getAll();
    const category = categories.find(cat => cat.slug === slug);
    
    if (!category) {
      console.warn(`Category with slug "${slug}" not found`);
      return null;
    }
    
    return category;
  } catch (error) {
    console.error(`Error fetching category with slug ${slug}:`, error);
    throw error;
  }
}

/**
 * Tạo category mới
 * @param {Object} categoryData - Dữ liệu category {name, image}
 * @returns {Promise<Object>} Category vừa tạo
 */
async function create(categoryData) {
  try {
    const response = await fetch(`${API_BASE_URL}/categories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(categoryData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating category:', error);
    throw error;
  }
}

/**
 * Cập nhật category theo ID
 * @param {number} id - ID của category cần cập nhật
 * @param {Object} categoryData - Dữ liệu cần cập nhật {name, image}
 * @returns {Promise<Object>} Category đã cập nhật
 */
async function update(id, categoryData) {
  try {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(categoryData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error updating category with ID ${id}:`, error);
    throw error;
  }
}

/**
 * Xóa category theo ID
 * @param {number} id - ID của category cần xóa
 * @returns {Promise<boolean>} true nếu xóa thành công
 */
async function deleteCategory(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
      method: 'DELETE'
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return true;
  } catch (error) {
    console.error(`Error deleting category with ID ${id}:`, error);
    throw error;
  }
}

/**
 * Lấy tất cả products theo category ID
 * @param {number} categoryId - ID của category
 * @returns {Promise<Array>} Danh sách products thuộc category
 */
async function getProductsByCategoryId(categoryId) {
  try {
    const response = await fetch(`${API_BASE_URL}/categories/${categoryId}/products`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching products for category ${categoryId}:`, error);
    throw error;
  }
}

// Export các hàm
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getAll,
    getByID,
    getBySlug
  };
}

// Ví dụ sử dụng
async function examples() {
  console.log('=== Ví dụ sử dụng ===\n');
  
  try {
    // 1. Lấy tất cả categories
    console.log('1. Lấy tất cả categories:');
    const allCategories = await getAll();
    console.log(`Tổng số categories: ${allCategories.length}`);
    console.log('Danh sách:', allCategories);
    console.log('\n');
    
    // 2. Lấy category theo ID
    console.log('2. Lấy category theo ID = 7:');
    const categoryById = await getByID(7);
    console.log(categoryById);
    console.log('\n');
    
    // 3. Lấy category theo slug
    console.log('3. Lấy category theo slug = "clothes":');
    const categoryBySlug = await getBySlug('clothes');
    console.log(categoryBySlug);
    console.log('\n');
    
  } catch (error) {
    console.error('Lỗi khi thực thi examples:', error);
  }
}

// Uncomment dòng dưới để chạy ví dụ
// examples();
