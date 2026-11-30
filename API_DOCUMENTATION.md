# E-Commerce API Documentation

Local base URL: `http://localhost:5000`

## GET `/api/health`

Returns API status.

## GET `/api/products`

Returns products from MongoDB.

Optional query parameters:
- `category`: category name (for example, `Tech`)
- `search`: case-insensitive product-name search

Success response: `200 OK`
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "MongoDB-generated-id",
      "name": "Minimal Watch",
      "category": "Accessories",
      "price": 2199
    }
  ]
}
```

## GET `/api/products/:id`

Returns a product by ID. Invalid IDs return `400`; missing products return `404`.

## POST `/api/orders`

Creates an order. Product IDs and quantities are supplied by the client. Product prices and order total are read/calculated on the server.

Request:
```json
{
  "customer": {
    "name": "Sam Taylor",
    "email": "sam@example.com",
    "address": "12 Example Road, Hyderabad, 500001"
  },
  "items": [
    { "productId": "REPLACE_WITH_PRODUCT_ID", "quantity": 1 }
  ]
}
```

Success response: `201 Created`
```json
{
  "success": true,
  "message": "Your order has been placed successfully.",
  "data": {
    "orderId": "MongoDB-generated-id",
    "total": 1299,
    "status": "Placed"
  }
}
```

Validation failures return `400 Bad Request`. Order submissions are rate-limited to 10 requests per 15 minutes per client.
