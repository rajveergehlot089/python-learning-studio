# Error Handling + Validation + Middleware

> Source: `Week_13_S3_Error_Handling_Validation_Middleware_Final.pdf` (WsCube Tech | Upskilling Bharat)

## 1. Introduction

Typical API request pipeline:
`Request → Validation → Middleware → Business Logic → Error Handling → Response`

Without validation, middleware, and error handling:
- Invalid data enters the system
- Application crashes
- Security issues occur
- Difficult debugging

---

## 2. What is Middleware?

Middleware is a function that executes between the request and response cycle:
`Client Request → Middleware → Route Handler → Response`

```js
function middleware(req, res, next) {
  console.log("Middleware Running");
  next(); // passes control to the next middleware or route
}
```

```js
app.use((req, res, next) => {
  console.log("Request Received");
  next();
});
```

---

## 3. Request Lifecycle

`Browser → Request → Middleware 1 → Middleware 2 → Route → Response`

Middleware runs in registration order when `next()` is called.

---

## 4. Types of Middleware

1. **Application Middleware:** Runs for all routes (`app.use(...)`).
2. **Route Middleware:** Runs only for specific routes (`app.get("/users", middleware, (req, res) => ...)`).
3. **Built-in Middleware:** Provided by Express (e.g., `express.json()`).
4. **Error Middleware:** Handles errors globally (4 parameters).

---

## 5. Built-in Middleware (`express.json()`)

Parses JSON request body. Without it, `req.body` is `undefined`.
```js
app.use(express.json());
```

---

## 6. Creating Custom Middleware (Logger Example)

```js
function logger(req, res, next) {
  console.log(req.method, req.url);
  next();
}

app.use(logger);
```

---

## 7. Authentication Middleware

```js
function auth(req, res, next) {
  const isLoggedIn = true;
  if (!isLoggedIn) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

app.get("/dashboard", auth, (req, res) => {
  res.send("Dashboard");
});
```

---

## 8–12. Validation

Validation checks whether incoming data is correct before processing it (required fields, email format, password length, number checks).

### Manual Validation
```js
app.post("/register", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "All Fields Required" });
  }
  res.send("Success");
});
```

### Reusable Validation Middleware
```js
function validateUser(req, res, next) {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Name Required" });
  }
  next();
}

app.post("/users", validateUser, (req, res) => {
  res.send("Created");
});
```

### Common Validation Checks
- Required: `if (!name)`
- Minimum Length: `if (password.length < 8)`
- Email Format: `if (!email.includes("@"))`
- Number Check: `if (age < 18)`

---

## 13–15. Error Handling & `try...catch`

Error handling catches and manages application errors gracefully instead of crashing the app.

```js
app.get("/error", (req, res) => {
  try {
    throw new Error("Something Wrong");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
```

---

## 16–17. Global Error Handler & `next(error)`

Express error-handling middleware requires **4 parameters**: `(err, req, res, next)`.

```js
app.get("/users", (req, res, next) => {
  try {
    throw new Error("Database Error");
  } catch (error) {
    next(error);
  }
});

// Global Error Middleware
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: err.message
  });
});
```

Flow: `Route Error → next(error) → Global Handler → Response`

---

## 18. 404 Middleware

For routes that do not exist:
```js
app.use((req, res) => {
  res.status(404).json({ message: "Route Not Found" });
});
```

---

## 19. Recommended Structure

```text
project
├── middleware
│   ├── auth.js
│   ├── logger.js
│   └── validateUser.js
├── routes
│   └── userRoutes.js
├── controllers
└── app.js
```

---

## 20. Real API Flow & Conclusion

`Client Request → Logger Middleware → Auth Middleware → Validation Middleware → Controller → Database → Response` (+ Error Handling)

Foundation for MongoDB, Mongoose, JWT Authentication, User Login Systems, Full CRUD APIs, and Production-Ready Backend Development.
