# 📦 Product Management API

## 🚀 Overview

This project is a **Product Management API** built with **Node.js** and **Nest.js**. It provides functionalities to manage products, categories, and user authentication. The API supports CRUD operations, search, pagination, like/unlike features, caching, and JWT-based authentication. Full API documentation is available at `/api-docs` through Swagger.

## ✨ Features

* CRUD operations for products and categories
* Pagination support for product listing
* Search products by name
* Like/Unlike feature with toggle functionality
* JWT-based authentication
* API response caching for enhanced performance
* Swagger documentation available at `/api-docs`

## 📌 API Endpoints

### 🔹 **Authentication**

| Method   | Endpoint             | Description                     | Authentication |
| -------- | -------------------- | ------------------------------- | -------------- |
| **POST** | `/api/auth/register` | Register a new user             | No             |
| **POST** | `/api/auth/login`    | User login and token generation | No             |

### 🔹 **Products**

| Method     | Endpoint                 | Description                                 | Authentication |
| ---------- | ------------------------ | ------------------------------------------- | -------------- |
| **GET**    | `/api/products`          | Retrieve all products (supports pagination) | No             |
| **POST**   | `/api/products`          | Add a new product                           | ✅ Yes          |
| **GET**    | `/api/products/search`   | Search products by name                     | No             |
| **POST**   | `/api/products/:id/like` | Like or Unlike a product                    | ✅ Yes          |
| **GET**    | `/api/products/:id`      | Get details of a specific product           | No             |
| **PUT**    | `/api/products/:id`      | Update product details                      | ✅ Yes          |
| **DELETE** | `/api/products/:id`      | Delete a product                            | ✅ Yes          |

### 🔹 **Categories**

| Method     | Endpoint            | Description             | Authentication |
| ---------- | ------------------- | ----------------------- | -------------- |
| **GET**    | `/api/category`     | Retrieve all categories | No             |
| **POST**   | `/api/category`     | Add a new category      | ✅ Yes          |
| **PUT**    | `/api/category/:id` | Update category details | ✅ Yes          |
| **DELETE** | `/api/category/:id` | Delete a category       | ✅ Yes          |

### 🔄 **Pagination**

You can use the following query parameters:

* `?page`: Page number (default is 1)
* `?limit`: Number of items per page (default is 10)

### 🔍 **Search**

To search for products by name:

```http
GET /api/products/search?q=productName
```

### 👍 **Like/Unlike Product**

* Authenticated users can like or unlike a product.
* Likes are toggled: if a user has liked a product, the next request will unlike it.

## 🔐 Authentication

* This API uses **JWT-based authentication**.
* To access protected routes, you need to include a valid JWT token in the `Authorization` header:

```http
Authorization: Bearer <your-token>
```

## 🚀 Caching Mechanism

* `GET /api/products` is cached to minimize database queries. Caching first 20 products and time to live (TTL) is set to 5 minutes.
* The cache is invalidated when:

  * A new product is added
  * A product is liked or unliked

## 🗃️ Data Model

### **User**

| Field          | Type     | Description                     |
| -------------- | -------- | ------------------------------- |
| `id`           | String   | Unique identifier               |
| `name`         | String   | User's name                     |
| `email`        | String   | User's email (unique)           |
| `createdAt`    | DateTime | User's creation timestamp       |
| `updatedAt`    | DateTime | User's last update timestamp    |

### **UserCredentials**

| Field      | Type   | Description           |
| ---------- | ------ | --------------------- |
| `id`       | String | Unique identifier     |
| `password` | String | Encrypted password    |
| `userId`   | String | Reference to the user |

### **Category**

| Field                | Type     | Description                       |
| -------------------- | -------- | --------------------------------- |
| `id`                 | String   | Unique identifier                 |
| `name`               | String   | Category name                     |
| `parentCategoryId`   | String   | Reference to the parent category  |
| `createdAt`          | DateTime | Category's creation timestamp     |
| `updatedAt`          | DateTime | Category's last update timestamp  |
| `childrenCategories` | Array    | List of child categories          |
| `products`           | Array    | List of products in this category |

### **Product**

| Field        | Type     | Description                     |
| ------------ | -------- | ------------------------------- |
| `id`         | String   | Unique identifier               |
| `name`       | String   | Product name                    |
| `price`      | Float    | Product price                   |
| `categories` | Array    | List of categories associated   |
| `likeCount`  | Number   | Number of likes                 |
| `createdAt`  | DateTime | Product's creation timestamp    |
| `updatedAt`  | DateTime | Product's last update timestamp |

### **ProductLikes**

| Field       | Type     | Description                          |
| ----------- | -------- | ------------------------------------ |
| `id`        | String   | Unique identifier                    |
| `userId`    | String   | ID of the user who liked the product |
| `productId` | String   | ID of the liked product              |
| `likeAt`    | DateTime | Timestamp when the like occurred     |

> The combination of \[`userId`, `productId`] is unique, ensuring a user can only like a product once.

## 🗂️ ERD Diagram

```plaintext
(User) 1 ---- N (ProductLikes) N ---- 1 (Product)

(Category) N ---- N (Product)

(Category) 1 ---- N (Category) [Parent - Child]

(User) 1 ---- 1 (UserCredentials)
```

## ⚙️ Getting Started

1. Clone the repository:

```bash
git clone https://github.com/iamvady/product-management-system.git
```

2. Navigate to the project folder:

```bash
cd product-management-system
```

3. Install dependencies:

```bash
yarn install --frozen-lockfile
```

## 🔧 Environment Variables

Create a `.env` file from `.env.example` in the root directory and configure it based on your environment.

Example:

```
POSTGRES_USER=admin
POSTGRES_PASSWORD=admin123456
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=product-management

DATABASE_URL=postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}?schema=public

ACCESS_TOKEN_SECRET='very-secret'
ACCESS_TOKEN_EXPIRES_IN='1d'

REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_DATABASE=0
REDIS_USERNAME=''
REDIS_PASSWORD=''
```

## 🏃 Running the Application

### 🔹 **Manual Setup**

```bash
# Generate Prisma Client
yarn prisma:generate

# Push database schema
yarn prisma:push

# Seed initial data
yarn seed:category
yarn seed:product

# Start the application
yarn start:dev
```

Swagger UI is available at [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

### 🔹 **Docker Setup**

```bash
# Build and run the Docker containers
docker compose up --build -d

# Push database schema
docker exec product-management-server yarn prisma:push

# Seed initial data
docker exec product-management-server yarn seed:category
docker exec product-management-server yarn seed:product
```

Swagger UI is available at [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

## 📜 License

This project is licensed under the MIT License.
