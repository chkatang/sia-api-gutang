# SIA API

A middleware API for the SIA (School Activity) application. The project uses Express for HTTP handling and Supabase for PostgreSQL data access.

## Features

- Express 5 HTTP server
- CORS support for cross-origin requests
- JSON request body parsing
- Supabase/PostgreSQL integration
- `/api/health` status endpoint
- Item retrieval through controller, service, and repository layers
- Create-order payload validation
- SQL schemas for items, orders, and order items

The API is written in CommonJS JavaScript and is also identified by the author comment in the source files as BSIT2-B1 work by Christhan Jophet K. Gutang.

## Requirements

- Node.js 18 or newer is recommended
- npm
- A Supabase project with PostgreSQL enabled
- Supabase credentials exposed as environment variables

## Installation

```powershell
npm install
```

Create a `.env` file in the project root. `.env` is excluded from Git:

```env
PORT=3000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

Use the Supabase project URL and anon key. Do not use or expose a service-role key in this public-facing Node.js process.

Before starting the server, run the SQL scripts in [`sql/`](sql/) in order: `items.sql`, `orders.sql`, and `order_items.sql`.

## Running the API

```powershell
node server.js
```

The server listens on `PORT` from `.env`, or port `3000` when `PORT` is not defined. Startup output identifies the server as **Gutang's Server**.

## API Endpoints

### Health check

```http
GET /api/health
```

The endpoint returns HTTP `200 OK` with a server-generated ISO 8601 timestamp:

```json
{
  "status": "OK",
  "message": "SIA Gutang Middleware Operational",
  "timestamp": "2026-12-09T13:27:35.213Z"
}
```

No item or order routes are currently registered in [`server.js`](server.js). The item and order logic in `src/` exists as application layers but is not yet exposed through HTTP routes.

## Database

The SQL scripts define three Supabase/PostgreSQL tables:

- [`items.sql`](sql/items.sql) creates `public.items` with UUID, name, price, stock, and creation timestamp columns.
- [`orders.sql`](sql/orders.sql) creates `public.orders` with a restricted reference to `auth.users`, total amount, status, and creation timestamp.
- [`order_items.sql`](sql/order_items.sql) creates `public.order_items` with foreign keys to orders and items.

The database constraints include:

- UUID primary keys generated with `gen_random_uuid()`
- Non-negative item prices and stock
- Non-negative order totals
- Positive order-item quantities
- Non-negative order-item unit prices
- A four-value order status check: `pending`, `processing`, `completed`, and `cancelled`
- Cascading deletion for order items when their parent order is deleted
- Restricted deletion for items referenced by order items

## Order validation

[`createOrderValidation.js`](src/dto/createOrderValidation.js) exports `validateCreateOrder(payload)` and validates create-order payloads with these rules:

- `customerID` is required.
- `items` must be a non-empty array.
- Every item must include `itemID`.
- Every quantity must be a positive integer.

The result contains `isValid` and an `errors` array.

## Project structure

```text
server.js                         Express application entry point
src/config/supabaseClient.js      Supabase client configuration
src/controllers/itemController.js  HTTP-style item response handlers
src/services/itemService.js        Item business logic
src/repositories/itemRepository.js Supabase item queries
src/repositories/orderRepository.js
                                  Supabase order queries
src/dto/createOrderValidation.js  Create-order payload validation
sql/items.sql                     Items table definition
sql/orders.sql                    Orders table definition
sql/order_items.sql               Order-items table definition
```

## Project facts

- Package name: `sia-api`
- Package version: `1.0.0`
- Module system: CommonJS
- Main dependencies: `express`, `cors`, `dotenv`, and `@supabase/supabase-js`
- Default local port: `3000`
- Repository language: JavaScript
- Test script: not configured; `npm test` currently exits with an error

## Development notes

- Keep `.env` private and never commit real credentials.
- Apply database scripts in dependency order.
- If Supabase credentials are missing, [`supabaseClient.js`](src/config/supabaseClient.js) throws an initialization error.
- The item controller converts missing items into an HTTP `404` response, while repository/database failures are returned as HTTP `500` responses.
- The project currently has no automated test suite or lint configuration.

## References

- [Express 5 documentation](https://expressjs.com/)
- [Supabase JavaScript documentation](https://supabase.com/docs/reference/javascript)
- [HTTP Semantics, RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)
