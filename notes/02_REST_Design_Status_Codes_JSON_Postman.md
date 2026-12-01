# REST Design + Status Codes + JSON + Postman / Thunder Client + Testing Endpoints

> Source: `Week_13_S2_REST_Design_Status_Codes_JSON_Postman_Final.pdf` (WsCube Tech | Upskilling Bharat)

## 1. Introduction to APIs

**API** stands for **Application Programming Interface**. An API allows two applications to communicate with each other.
- Real-life analogy: `Customer → Waiter → Kitchen → Food`
- API flow: `Frontend → API → Database → Response` (the API acts as the waiter between client and server).

---

## 2. What is REST?

**REST** stands for **Representational State Transfer** — an architectural style used to build APIs.
A REST API allows clients to perform operations on resources using HTTP methods. Each resource has a unique URL (e.g. `/users`, `/products`, `/orders`, `/posts`):
- `GET /users` → Returns all users
- `GET /users/5` → Returns user with ID 5

---

## 3. REST Principles

- **Client-Server Architecture:** Frontend and Backend are independent.
- **Stateless:** Every request contains all necessary information; server doesn't remember previous requests.
- **Resource-Based URLs:** Use nouns, not verbs.
  - Good: `/users`, `/products`, `/orders`
  - Bad: `/getUsers`, `/getProducts`

---

## 4. Understanding HTTP

**HTTP** stands for **HyperText Transfer Protocol**, used for communication between Browser ↔ Server or Frontend ↔ Backend (`Client Request → Server → Response`).

---

## 5. HTTP Methods & CRUD Operations

| Operation | HTTP Method | Example |
|-----------|-------------|---------|
| Create | `POST` | `POST /users` (with body) |
| Read | `GET` | `GET /users` |
| Update (full) | `PUT` | `PUT /users/1` |
| Update (partial) | `PATCH` | `PATCH /users/1` |
| Delete | `DELETE` | `DELETE /users/1` |

---

## 6. What is JSON?

**JSON** stands for **JavaScript Object Notation**. Most APIs send and receive JSON.

```json
{
  "name": "Raj",
  "age": 20,
  "city": "Jodhpur"
}
```

**JSON Rules:**
- Keys must be strings in **double quotes** (`"name": "Raj"`, not `{name:"Raj"}`).
- Arrays of objects are supported:
  ```json
  [
    { "id": 1, "name": "Raj" },
    { "id": 2, "name": "Amit" }
  ]
  ```

**Why JSON?** Lightweight, Easy to Read, Easy to Parse, Language Independent.

---

## 7. API Endpoints

An endpoint is a specific URL where an API can be accessed:
- Good: `GET /users`, `GET /users/1`, `POST /users`, `DELETE /products/5`
- Bad: `/getAllUsers`, `/deleteUser`, `/updateProduct`

---

## 8. HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| `200 OK` | Success | `GET /users` |
| `201 Created` | Resource successfully created | `POST /users` |
| `204 No Content` | Success, no response body | `DELETE /users/5` |
| `400 Bad Request` | Client sent invalid data | Validation failure |
| `401 Unauthorized` | User not authenticated | Missing/invalid auth |
| `403 Forbidden` | Authenticated but not allowed | Insufficient permissions |
| `404 Not Found` | Resource does not exist | `GET /users/999` |
| `500 Internal Server Error` | Server-side error | Unhandled server error |

---

## 9. Building REST Routes in Express

```js
const express = require("express");
const app = express();

app.use(express.json());

// GET Route
app.get("/users", (req, res) => {
  res.json([{ id: 1, name: "Raj" }]);
});

// POST Route
app.post("/users", (req, res) => {
  res.status(201).json({ message: "User Created" });
});

// DELETE Route
app.delete("/users/:id", (req, res) => {
  res.status(204).send();
});
```

---

## 10. Request Body (`req.body`)

Used in `POST`, `PUT`, `PATCH`. Requires `app.use(express.json())`:
```js
app.post("/users", (req, res) => {
  console.log(req.body);
});
```

---

## 11. Route Parameters (`req.params`)

Example `/users/5`:
```js
app.get("/users/:id", (req, res) => {
  console.log(req.params.id); // 5
});
```

---

## 12. Query Parameters (`req.query`)

Example `/users?page=2`:
```js
app.get("/users", (req, res) => {
  console.log(req.query.page); // 2
});
```

---

## 13. What is Postman?

A popular API testing tool used to send requests, view responses, test APIs, save collections, and share APIs.
- Example: `GET http://localhost:3000/users` → Send → inspect JSON response.

---

## 14. Thunder Client

VS Code extension for API testing (lightweight alternative to Postman inside VS Code).

---

## 15. Headers

Headers provide additional metadata, e.g. `Content-Type: application/json` (indicates request contains JSON). In Express, `app.use(express.json())` is required to populate `req.body`.

---

## 16. Testing Workflow & Example API Structure

Workflow: `Create Route → Run Server → Open Postman → Send Request → Check Response → Verify Status Code`

Standard REST endpoints:
- `GET /users`
- `GET /users/:id`
- `POST /users`
- `PUT /users/:id`
- `DELETE /users/:id`

## Conclusion
`Client → HTTP Request → REST Endpoint → Express Route → JSON Response → Status Code → Postman Testing`

Essential foundation before MongoDB, Authentication, JWT, Full CRUD Applications, MERN Stack Development, and Production APIs.
