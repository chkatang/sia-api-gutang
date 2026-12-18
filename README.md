# SIA API

<div align="center">

**A middleware API for SIA (School Activity) school activity and order operations.**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

**Built by Christhan Jophet K. Gutang · BSIT2-B1 / BSIT2-B2**

</div>

---

## What This Project Does

SIA API is the middleware between a future or existing SIA client and a Supabase/PostgreSQL backend. It is being developed with a separated, maintainable request flow:

```mermaid
flowchart LR
    Client[Client / Frontend] --> Route[Express Route]
    Route --> Controller[Controller]
    Controller --> Service[Service]
    Service --> Repository[Repository]
    Repository --> Supabase[(Supabase PostgreSQL)]

    Route -. not mounted yet .-> Server[server.js]
```

The project currently provides:

- A live health-check endpoint
- CORS and JSON request support
- Supabase client configuration
- Item retrieval logic for a full list or one item
- Create-order validation
- PostgreSQL schemas for items, orders, and order items
- A route module for future item endpoint registration

> [!NOTE]
> The item route module exists at `src/routes/itemRoute.js`, but `server.js` does not mount it yet. The live HTTP endpoint available today is `/api/health`.

---

## Tech Stack

| Area | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express 5 |
| Database | Supabase / PostgreSQL |
| Configuration | dotenv |
| Cross-origin access | CORS |
| Module format | CommonJS |

---

## Live Endpoint

### Health Check

```http
GET /api/health
```

Example response:

```json
{
  "status": "OK",
  "message": "SIA Gutang Middleware Operational",
  "timestamp": "2026-12-18T13:06:11.947Z"
}
```

The timestamp is generated for every request with `new Date().toISOString()`.

---

## Application Flow

The item feature follows a layered architecture:

```text
HTTP Request
    ↓
itemRoute.js       Maps routes to controller methods
    ↓
itemController.js  Handles requests and HTTP responses
    ↓
itemService.js     Runs item business logic
    ↓
itemRepository.js  Queries Supabase
    ↓
PostgreSQL
```

### Item operations

| Operation | Route module | Repository behavior |
|---|---|---|
| Get all items | `GET /` | Reads `items`, newest first |
| Get item by ID | `GET /:id` | Reads one item by `itemID` |
| Missing item | Controller | Returns `404 Item not found` |
| Database failure | Controller | Returns `500` with the error message |

The route module is ready for mounting as:

```js
app.use("/api/items", itemRoute);
```

---

## Database Design

The project uses three normalized PostgreSQL tables.

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEMS : contains
    ITEMS ||--o{ ORDER_ITEMS : references

    USERS {
        uuid id PK
    }

    ITEMS {
        uuid id PK
        varchar name
        numeric price
        integer stock
        timestamptz created_at
    }

    ORDERS {
        uuid id PK
        uuid user_id FK
        numeric total_amount
        varchar status
        timestamptz created_at
    }

    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid item_id FK
        integer quantity
        numeric unit_price
    }
```

### Database facts

- UUID primary keys use `gen_random_uuid()`
- Items have non-negative price and stock constraints
- Orders use Supabase Auth users through `auth.users(id)`
- Order totals must be non-negative
- Quantities must be positive integers
- Unit prices must be non-negative
- Supported order statuses:
  - `pending`
  - `processing`
  - `completed`
  - `cancelled`
- Deleting an order cascades to its order items
- Deleting an item is restricted while order items reference it

| SQL file | Table created |
|---|---|
| [`sql/items.sql`](sql/items.sql) | `public.items` |
| [`sql/orders.sql`](sql/orders.sql) | `public.orders` |
| [`sql/order_items.sql`](sql/order_items.sql) | `public.order_items` |

---

## Project Gallery

<div align="center">

### Supabase Tables

<img src="screenshots/Screenshot%202026-12-04%20123838.png" alt="Supabase table editor showing SIA database tables" width="850">

### Items Schema

<img src="screenshots/Screenshot%202026-12-04%20124743.png" alt="Items table SQL schema" width="850">

### Orders Schema

<img src="screenshots/Screenshot%202026-12-04%20124756.png" alt="Orders table SQL schema" width="850">

### Order Items Schema

<img src="screenshots/Screenshot%202026-12-04%20124823.png" alt="Order items table SQL schema" width="850">

</div>

---

## Requirements

- Node.js 18 or newer
- npm
- A Supabase project
- Supabase project URL
- Supabase anon key

---

## Setup

### 1. Install dependencies

```powershell
npm install
```

### 2. Configure environment variables

Create `.env` in the project root:

```env
PORT=3000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

`.env` is ignored by Git. Never use or expose the Supabase service-role key in this API.

### 3. Create the database tables

Run these SQL files in the Supabase SQL Editor, in this order:

1. [`sql/items.sql`](sql/items.sql)
2. [`sql/orders.sql`](sql/orders.sql)
3. [`sql/order_items.sql`](sql/order_items.sql)

### 4. Start the server

```powershell
node server.js
```

Visit:

```text
http://localhost:3000/api/health
```

The default port is `3000` when `PORT` is not set.

---

## Order Validation

[`src/dto/createOrderValidation.js`](src/dto/createOrderValidation.js) exports `validateCreateOrder(payload)`.

```js
const result = validateCreateOrder({
  customerID: "customer-123",
  items: [
    { itemID: "item-456", quantity: 2 }
  ]
});
```

Validation rules:

- `customerID` is required
- `items` must be a non-empty array
- Every item must include `itemID`
- Every quantity must be a positive integer

The result contains:

```json
{
  "isValid": true,
  "errors": []
}
```

---

## Project Structure

```text
sia-api/
├── server.js
├── src/
│   ├── config/
│   │   └── supabaseClient.js
│   ├── controllers/
│   │   └── itemController.js
│   ├── dto/
│   │   └── createOrderValidation.js
│   ├── repositories/
│   │   ├── itemRepository.js
│   │   └── orderRepository.js
│   ├── routes/
│   │   └── itemRoute.js
│   └── services/
│       └── itemService.js
├── sql/
│   ├── items.sql
│   ├── orders.sql
│   └── order_items.sql
└── screenshots/
```

---

## Project Facts

- Package: `sia-api`
- Version: `1.0.0`
- Main file: `index.js` (not yet used by the current startup command)
- Module system: CommonJS
- Start command: `node server.js`
- Default port: `3000`
- Test script: not configured
- No lint configuration: not configured

---

## Development Status

<table>
  <tr>
    <th>Complete</th>
    <th>In Progress / Planned</th>
  </tr>
  <tr>
    <td>
      ✅ Express server<br>
      ✅ CORS and JSON middleware<br>
      ✅ Health endpoint<br>
      ✅ Supabase connection<br>
      ✅ Item controller/service/repository<br>
      ✅ Item route module<br>
      ✅ Order repository<br>
      ✅ Database SQL schemas<br>
      ✅ Create-order validation
    </td>
    <td>
      ⏳ Mount item routes in <code>server.js</code><br>
      ⏳ Add order routes and controller/service layers<br>
      ⏳ Add authentication middleware<br>
      ⏳ Add automated tests<br>
      ⏳ Add API startup scripts<br>
      ⏳ Add complete API documentation
    </td>
  </tr>
</table>

---

## References

- [Express 5 Documentation](https://expressjs.com/)
- [Supabase JavaScript Documentation](https://supabase.com/docs/reference/javascript)
- [Supabase Database](https://supabase.com/docs/guides/database)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
