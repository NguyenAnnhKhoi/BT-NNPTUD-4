# Categories API Documentation

## Base URL
```
http://localhost:3000/api/v1/categories
```

## Cấu trúc dữ liệu Category
```json
{
  "id": 7,
  "name": "Clothes",
  "slug": "clothes",
  "image": "https://i.imgur.com/QkIa5tT.jpeg",
  "creationAt": "2026-02-05T16:51:34.000Z",
  "updatedAt": "2026-02-05T16:51:34.000Z"
}
```

## API Endpoints

### 1. GET /api/v1/categories
**Mô tả:** Lấy tất cả categories, có thể lọc theo name

**Query Parameters:**
- `name` (optional): Lọc categories theo tên

**Ví dụ:**
```bash
# Lấy tất cả categories
GET http://localhost:3000/api/v1/categories

# Lọc theo name
GET http://localhost:3000/api/v1/categories?name=Clothes
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [...]
}
```

---

### 2. GET /api/v1/categories/:id
**Mô tả:** Lấy category theo ID

**Ví dụ:**
```bash
GET http://localhost:3000/api/v1/categories/1
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Electronics",
    "slug": "electronics",
    "image": "https://i.imgur.com/QkIa5tT.jpeg",
    "creationAt": "2026-02-05T16:51:34.000Z",
    "updatedAt": "2026-02-05T16:51:34.000Z"
  }
}
```

---

### 3. GET /api/v1/categories/slug/:slug
**Mô tả:** Lấy category theo slug

**Ví dụ:**
```bash
GET http://localhost:3000/api/v1/categories/slug/clothes
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "name": "Clothes",
    "slug": "clothes",
    "image": "https://i.imgur.com/QkIa5tT.jpeg",
    "creationAt": "2026-02-05T16:51:34.000Z",
    "updatedAt": "2026-02-05T16:51:34.000Z"
  }
}
```

---

### 4. GET /api/v1/categories/:id/products
**Mô tả:** Lấy tất cả products thuộc category có id tương ứng

**Ví dụ:**
```bash
GET http://localhost:3000/api/v1/categories/1/products
```

**Response:**
```json
{
  "success": true,
  "category": "Electronics",
  "count": 2,
  "data": [
    {
      "id": 1,
      "name": "Laptop Dell XPS",
      "price": 1200,
      "categoryId": 1,
      "description": "High performance laptop",
      "images": ["https://i.imgur.com/QkIa5tT.jpeg"],
      "creationAt": "2026-02-05T16:51:34.000Z",
      "updatedAt": "2026-02-05T16:51:34.000Z"
    }
  ]
}
```

---

### 5. POST /api/v1/categories
**Mô tả:** Tạo category mới

**Request Body:**
```json
{
  "name": "Books",
  "image": "https://i.imgur.com/example.jpeg"
}
```

**Ví dụ:**
```bash
POST http://localhost:3000/api/v1/categories
Content-Type: application/json

{
  "name": "Books",
  "image": "https://i.imgur.com/example.jpeg"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Category created successfully",
  "data": {
    "id": 4,
    "name": "Books",
    "slug": "books",
    "image": "https://i.imgur.com/example.jpeg",
    "creationAt": "2026-02-06T10:30:00.000Z",
    "updatedAt": "2026-02-06T10:30:00.000Z"
  }
}
```

---

### 6. PUT /api/v1/categories/:id
**Mô tả:** Cập nhật category

**Request Body:**
```json
{
  "name": "Updated Name",
  "image": "https://i.imgur.com/updated.jpeg"
}
```

**Ví dụ:**
```bash
PUT http://localhost:3000/api/v1/categories/1
Content-Type: application/json

{
  "name": "Electronics & Gadgets",
  "image": "https://i.imgur.com/updated.jpeg"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Category updated successfully",
  "data": {
    "id": 1,
    "name": "Electronics & Gadgets",
    "slug": "electronics-gadgets",
    "image": "https://i.imgur.com/updated.jpeg",
    "creationAt": "2026-02-05T16:51:34.000Z",
    "updatedAt": "2026-02-06T10:35:00.000Z"
  }
}
```

---

### 7. DELETE /api/v1/categories/:id
**Mô tả:** Xóa category (chỉ xóa được nếu không có products)

**Ví dụ:**
```bash
DELETE http://localhost:3000/api/v1/categories/3
```

**Response:**
```json
{
  "success": true,
  "message": "Category deleted successfully",
  "data": {
    "id": 3,
    "name": "Furniture",
    "slug": "furniture",
    "image": "https://i.imgur.com/QkIa5tT.jpeg",
    "creationAt": "2026-02-05T16:51:34.000Z",
    "updatedAt": "2026-02-05T16:51:34.000Z"
  }
}
```

---

## Error Responses

### 404 Not Found
```json
{
  "success": false,
  "error": "Category not found"
}
```

### 400 Bad Request
```json
{
  "success": false,
  "error": "Name is required"
}
```

### 409 Conflict
```json
{
  "success": false,
  "error": "Category with this name already exists"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Error message",
  "message": "Detailed error message"
}
```

---

## Testing với cURL

### Lấy tất cả categories
```bash
curl http://localhost:3000/api/v1/categories
```

### Lấy category theo ID
```bash
curl http://localhost:3000/api/v1/categories/1
```

### Lọc categories theo name
```bash
curl "http://localhost:3000/api/v1/categories?name=Clothes"
```

### Lấy products của category
```bash
curl http://localhost:3000/api/v1/categories/1/products
```

### Tạo category mới
```bash
curl -X POST http://localhost:3000/api/v1/categories \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Books\",\"image\":\"https://i.imgur.com/example.jpeg\"}"
```

### Cập nhật category
```bash
curl -X PUT http://localhost:3000/api/v1/categories/1 \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Updated Name\"}"
```

### Xóa category
```bash
curl -X DELETE http://localhost:3000/api/v1/categories/3
```

---

## Notes
- Slug được tự động tạo từ name khi tạo hoặc cập nhật category
- Không thể xóa category nếu có products liên kết
- Tất cả response đều bao gồm `success` field để kiểm tra kết quả
