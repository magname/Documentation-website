<script>
  import DocPage from '$lib/components/docs/DocPage.svelte';
</script>

<DocPage title="API Overview" description="Comprehensive API reference and examples">

# API Reference

Welcome to the API documentation. Our API follows REST principles and provides predictable, resource-oriented URLs.

## Base URL

All API requests should be made to:
```
https://api.example.com/v1
```

For development:
```
http://localhost:3000/api/v1
```

## Authentication

All API requests require authentication using JWT tokens.

### Obtaining a Token
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "your_password"
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 900
}
```

### Using the Token

Include the access token in the Authorization header:
```bash
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Core Endpoints

### Users

#### Get All Users
```bash
GET /users
```

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 20)
- `sort` (string): Sort field (default: createdAt)

**Example Response:**
```json
{
  "data": [
    {
      "id": "user_123",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "admin",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

## Rate Limiting

API requests are limited to:

- **100 requests per minute** for authenticated users
- **20 requests per minute** for unauthenticated requests

## Error Handling

Our API uses conventional HTTP response codes:

- **200 OK**: Request succeeded
- **201 Created**: Resource created successfully
- **400 Bad Request**: Invalid request parameters
- **401 Unauthorized**: Authentication required
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource not found
- **429 Too Many Requests**: Rate limit exceeded
- **500 Internal Server Error**: Server error

---

**Need more details?** Contact the API team.

</DocPage>