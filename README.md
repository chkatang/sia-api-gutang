# SIA API

A middleware API for the SIA (School Activity) application, built with Express and Supabase.

## Features

- Express HTTP server
- Cross-origin request support through CORS
- JSON request parsing
- Health check endpoint
- Supabase configuration
- Order request validation
- PostgreSQL schemas for items, orders, and order items

## Requirements

- Node.js
- npm
- A Supabase project

## Installation

```powershell
npm install
```

Create a `.env` file in the project root:

```env
PORT=3000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

Never commit the `.env` file or expose the Supabase service-role key to clients.

## Running the API

```powershell
node server.js
```

The server listens on `PORT` from `.env`, or port `3000` when `PORT` is not set.

## API endpoints

### Health check

```http
GET /api/health
```

Response:

```json
{
  "status": "OK",
  "message": "SIA Gutang Middleware Operational",
  "timestamp": "2026-12-09T13:27:35.213Z"
}
```

## Database

The SQL scripts in [`sql/`](sql/) define the Supabase tables:

- [`items.sql`](sql/items.sql) creates `public.items`.
- [`orders.sql`](sql/orders.sql) creates `public.orders`.
- [`order_items.sql`](sql/order_items.sql) creates `public.order_items`.

The schemas include UUID primary keys, timestamps, foreign-key relationships, and checks for non-negative prices, non-negative stock, positive quantities, and valid order statuses.

## Order validation

[`validateCreateOrder.js`](src/dto/validateCreateOrder.js) validates create-order payloads with these rules:

- `customerID` is required.
- `items` must be a non-empty array.
- Every item must include `itemID`.
- Every quantity must be a positive integer.

## Project structure

```text
server.js                         Express application entry point
src/config/supabaseClient.js      Supabase client configuration
src/dto/validateCreateOrder.js    Create-order payload validation
sql/items.sql                     Items table definition
sql/orders.sql                    Orders table definition
sql/order_items.sql               Order-items table definition
```

## References

- [Express 5 documentation](https://expressjs.com/)
- [Supabase JavaScript documentation](https://supabase.com/docs/reference/javascript)
- [HTTP Semantics, RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)
