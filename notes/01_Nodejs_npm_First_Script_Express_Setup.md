# Node.js + npm + First Script + Express Setup + First Server

> Source: `Week_13_S1_Nodejs_npm_First_Script_Express_Setup_Final.pdf` (WsCube Tech | Upskilling Bharat)

## 1. Introduction to Node.js

### What is Node.js?
Node.js is a JavaScript runtime environment that allows JavaScript to run outside the browser.

- Normally: `JavaScript → Browser`
- With Node.js: `JavaScript → Server`

Node.js is built on Google's V8 JavaScript Engine and enables developers to create server-side applications using JavaScript.

### Why Node.js?
- **Before Node.js:** Frontend → JavaScript, Backend → PHP, Java, Python, C#
- **After Node.js:** Frontend → JavaScript, Backend → JavaScript (One language for full-stack development)

### Benefits of Node.js
- Fast Execution
- Non-Blocking I/O
- Event Driven
- Lightweight
- Huge Ecosystem
- Easy API Development
- Real-Time Applications

### Real-World Uses
Popular companies using Node.js: Netflix, PayPal, Uber, LinkedIn.

---

## 2. Installing Node.js

- **Download:** Visit the Node.js Official Website
- **Verify Installation:**
  ```bash
  node -v   # e.g. v22.10.0
  npm -v    # e.g. 10.9.0
  ```
- Flow: `Node.js Installed → node command available → npm command available`

---

## 3. What is npm?

**npm** stands for **Node Package Manager**. It is the default package manager for Node.js.

**Purpose:**
- Install Packages
- Manage Dependencies
- Run Scripts
- Share Libraries

Example:
```bash
npm install express
```

### Popular npm Packages
| Package | Purpose |
|---------|---------|
| `express` | Server Framework |
| `mongoose` | MongoDB |
| `cors` | Cross-Origin Requests |
| `dotenv` | Environment Variables |
| `nodemon` | Auto Restart Server |

---

## 4. Creating Your First Node Project

```bash
mkdir my-project
cd my-project
npm init       # interactive
npm init -y    # quick initialization -> creates package.json
```

### `package.json`
Project configuration file storing Project Name, Version, Dependencies, and Scripts.

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "main": "index.js"
}
```

Project structure:
```text
Project
├── package.json
├── node_modules
└── index.js
```

---

## 5. Your First Node Script

`index.js`:
```js
console.log("Hello Node.js");
```

Run:
```bash
node index.js
# Output: Hello Node.js
```

---

## 6. Variables in Node.js

```js
const name = "Raj";
console.log(name); // Output: Raj
```

---

## 7. Reading User Input

```js
process.argv.forEach(value => {
  console.log(value);
});
```

Run: `node index.js hello`

`process` is a global object used for:
- Command Line Arguments
- Environment Variables
- Current Process Information

---

## 8. Understanding Modules

Node uses modules to organize code (reusable code, better organization, easy maintenance).

Export (`math.js`):
```js
function add(a, b) {
  return a + b;
}
module.exports = add;
```

Import:
```js
const add = require("./math");
console.log(add(2, 3)); // Output: 5
```

---

## 9. What is Express.js?

Express.js is a lightweight web framework for Node.js.
- Without Express: `Node.js → Complex Server Code`
- With Express: `Node.js → Express → Easy Server Development`

**Benefits:** Routing, Middleware, APIs, Easy Configuration, Fast Development.

Install:
```bash
npm install express
```
Creates/updates `node_modules`, `package-lock.json`, and `package.json`.

---

## 10–12. Creating & Starting Your First Express Server

`server.js`:
```js
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome To Express");
});

app.listen(3000, () => {
  console.log("Server Running On Port 3000");
});
```

Run:
```bash
node server.js
```
Open `http://localhost:3000` → Output: `Welcome To Express`

Flow: `Browser Request → Express Route → Response`

---

## 13. Multiple Routes

```js
app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/about", (req, res) => {
  res.send("About Page");
});

app.get("/contact", (req, res) => {
  res.send("Contact Page");
});
```

---

## 14. What are `req` and `res`?

- `req` (Request Object): Contains URL, Headers, Body, Query Parameters.
- `res` (Response Object): Used to send data.

Flow: `Request → req → Server Logic → res → Response`

---

## 15. JSON Response

Most APIs return JSON:
```js
app.get("/user", (req, res) => {
  res.json({
    name: "Raj",
    age: 20
  });
});
```

---

## 16. What is Nodemon?

Automatically restarts the server on code changes.

```bash
npm install -D nodemon
npx nodemon server.js
```

---

## 17. Scripts in `package.json`

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```
Run with `npm run dev`.

---

## 18. Recommended Project Structure

```text
project
├── node_modules
├── package.json
├── package-lock.json
├── server.js
├── routes
├── controllers
└── middleware
```
*(For beginners, `package.json` and `server.js` are enough.)*

---

## Conclusion
Backend development flow:
`Node.js → npm → package.json → Express → Routes → Request (req) → Response (res) → Server`

Foundation for REST APIs, Authentication Systems, Full Stack Applications, MERN Stack Development, and Production Backend Services.
