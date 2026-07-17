# Mini CRM Backend

A beginner-friendly REST API built with Node.js, Express, MongoDB, JWT, and
Nodemailer.

## 1. Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## 2. Folder Structure

```text
backend/
  config/       database and environment configuration
  controllers/  request handling and business rules
  middleware/   authentication, errors, security, and validation
  models/       MongoDB schemas
  routes/       API URLs and middleware order
  validators/   request validation rules
  utils/        reusable helpers
  server.js     Express setup, routes, database connection, and startup
```

## 3. Response Format

Successful APIs use one predictable shape:

```json
{
  "success": true,
  "message": "Customers fetched successfully",
  "data": { "customers": [] },
  "meta": { "page": 1, "limit": 10, "total": 0, "totalPages": 0 }
}
```

Errors use:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [{ "field": "email", "message": "A valid email is required" }]
}
```

## 4. Authentication And Roles

Send the JWT with protected requests:

```text
Authorization: Bearer YOUR_TOKEN
```

New accounts receive the `user` role. Users can read and update only records
they created. An `admin` can access all records and delete customers or leads.
Registration never accepts a role from the request body, which prevents users
from making themselves admins.

For local development, promote a trusted account from MongoDB:

```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

In a larger application this action should be an audited admin-only feature.

## 5. Pagination, Search, And Filters

Customer example:

```text
GET /api/customers?page=1&limit=10&search=acme&status=Active
```

Lead example:

```text
GET /api/leads?page=1&limit=10&search=alex&status=New&source=Website
```

The maximum page size is 100. Search covers name, email, phone, and company.

## 6. Improvements Explained

1. **Central error handling:** Controllers throw errors to one middleware, so
   every error response is consistent and controller code stays readable.
2. **Validation:** `express-validator` rejects invalid emails, IDs, statuses,
   phone numbers, pagination values, and oversized text before database work.
3. **Security:** Helmet adds secure HTTP headers, rate limits slow abusive
   traffic, request bodies are limited to 10 KB, passwords are hidden by
   default, and update fields are explicitly allowed.
4. **Role authorization:** `protect` verifies identity; `authorize` checks
   permissions. Keeping these jobs separate makes routes easy to read.
5. **Record ownership:** A normal user cannot view another user's customers or
   leads. Admin dashboard counts include all records; user counts include only
   their own.
6. **Pagination and search:** List APIs return a small page plus metadata rather
   than loading the whole collection into memory.
7. **Environment configuration:** One config module reads and validates values.
   `.env.example` documents settings without exposing real secrets.
8. **Clean startup:** The database connects before the HTTP server starts, and
   shutdown signals close the server cleanly.

## 7. API Routes

| Method | Route | Access |
| --- | --- | --- |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/profile` | Authenticated |
| GET/POST | `/api/customers` | Authenticated |
| GET/PUT | `/api/customers/:id` | Owner or admin |
| DELETE | `/api/customers/:id` | Admin |
| GET/POST | `/api/leads` | Authenticated |
| GET/PUT | `/api/leads/:id` | Owner or admin |
| DELETE | `/api/leads/:id` | Admin |
| GET | `/api/dashboard` | Authenticated |
| POST | `/api/email/send` | Authenticated |
