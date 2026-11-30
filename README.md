# Responsive E-Commerce Website

A responsive full-stack shopping website built with HTML5, CSS3, JavaScript, Node.js, Express and MongoDB. The project includes a product catalogue, category filters, search, shopping cart and a demo checkout that stores orders in MongoDB.

## Features

- Responsive product catalogue for desktop, tablet and mobile
- Product search and category filtering
- Add-to-cart, quantity controls, remove item and live subtotal
- Checkout form with server-side order creation
- MongoDB product and order collections
- Product API and order API
- Sample product seeding on first startup
- Input validation, safe server-side price calculation and rate limiting
- Helmet security headers
- Automated API tests

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Testing | Node.js Test Runner, Supertest |

## Requirements

- Node.js 18 or later
- npm
- MongoDB Community Server or MongoDB Atlas account

## Installation and setup

1. Extract the ZIP and open the `responsive-ecommerce-website` folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to a new file named `.env`.
4. Configure your MongoDB connection:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce_db
   NODE_ENV=development
   ```

   For MongoDB Atlas, use your Atlas connection string instead. Keep `.env` private; it is ignored by Git.

5. Start MongoDB, then run:

   ```bash
   npm start
   ```

6. Open `http://localhost:5000`. On the first start, six sample products are inserted automatically if the products collection is empty.

For development with automatic restarts:

```bash
npm run dev
```

## API documentation

Base URL: `http://localhost:5000`

### GET `/api/health`

Returns API status.

### GET `/api/products`

Returns all products.

Optional query parameters:
- `category` — filter by category, e.g. `?category=Tech`
- `search` — search product names, e.g. `?search=watch`

### GET `/api/products/:id`

Returns one product by MongoDB ID. Returns `404` if not found.

### POST `/api/orders`

Creates an order using product IDs and quantities. The backend retrieves product prices from MongoDB and calculates the total; it does not trust prices sent by the browser.

Request body:

```json
{
  "customer": {
    "name": "Sam Taylor",
    "email": "sam@example.com",
    "address": "12 Example Road, Hyderabad, 500001"
  },
  "items": [
    { "productId": "REPLACE_WITH_PRODUCT_ID", "quantity": 2 }
  ]
}
```

Success response: `201 Created`, including the order ID, total and status. Invalid input returns `400 Bad Request`.

## Database schema

### Product collection

| Field | Type | Description |
|---|---|---|
| name | String | Product name |
| description | String | Product description |
| category | String | Product category |
| price | Number | Price in INR |
| image | String | Product image URL |
| badge | String | Optional product label |
| inStock | Boolean | Availability |
| createdAt / updatedAt | Date | Timestamps |

### Order collection

| Field | Type | Description |
|---|---|---|
| customer.name | String | Customer name |
| customer.email | String | Customer email |
| customer.address | String | Delivery address |
| items | Array | Product reference, name, price and quantity |
| total | Number | Server-calculated order total |
| status | String | Placed, Processing, Shipped or Delivered |
| createdAt / updatedAt | Date | Timestamps |

## Testing

Run:

```bash
npm test
```

The tests cover the health endpoint, API error handling when the database is not connected, and validation of incomplete order requests. A running MongoDB instance is required to test the complete shopping and checkout flow manually.

## Project structure

```text
responsive-ecommerce-website/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── src/
│   ├── config/db.js
│   ├── models/
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── utils/seedProducts.js
│   └── app.js
├── tests/api.test.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
├── API_DOCUMENTATION.md
└── README.md
```

## Customization before submission

- Replace the sample store name, product content and images with your own choices.
- Review product image links and update any image that does not load.
- Configure your own MongoDB database.
- Test product search, category filters, cart quantity updates and checkout.
- Add screenshots and a short demo video if your internship portal requests them.

## Important note

This is a learning/demo e-commerce project. Checkout stores an order but does not process real payments, manage customer accounts, or provide production shipping integrations. Do not enter real payment details. For a production store, add authentication, payment gateway integration, inventory transactions and further security review.
