# Product CRUD API

A REST API for managing products, built with Express.js and in-memory storage.

## Getting started

Requires Node.js 18 or later.

```bash
npm install
npm start
```

The server runs at `http://localhost:3000`.

## Endpoints

| Method | Endpoint            | Description         | Success |
|--------|---------------------|---------------------|---------|
| POST   | `/api/products`     | Create a product    | 201     |
| GET    | `/api/products`     | Get all products    | 200     |
| GET    | `/api/products/:id` | Get a product by ID | 200     |
| PUT    | `/api/products/:id` | Update a product    | 200     |
| DELETE | `/api/products/:id` | Delete a product    | 200     |

Invalid input returns `400`; a missing product or route returns `404`.

## Request body (POST and PUT)

```json
{
  "name": "Laptop",
  "description": "15-inch display",
  "price": 450000,
  "quantity": 10
}
```

`name`, `price` and `quantity` are required. `description` is optional.
PUT replaces the product's details, so send all the fields.

## Testing with curl (Git Bash, macOS or Linux)

```bash
curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d '{"name":"Laptop","price":450000,"quantity":10}'
curl http://localhost:3000/api/products
curl http://localhost:3000/api/products/1
curl -X PUT http://localhost:3000/api/products/1 -H "Content-Type: application/json" -d '{"name":"Laptop Pro","price":500000,"quantity":8}'
curl -X DELETE http://localhost:3000/api/products/1
```

Data is held in memory, so it resets when the server restarts.

## Project structure

```
server.js            Starts the server
src/app.js           Express app setup
src/routes/          URL definitions
src/controllers/     Request handling
src/data/            In-memory storage
src/middleware/      Validation and error handling
```
