## Project Structure
```text
goji-wallet-app/
|-public/
|   ├── index.html          # frontend sample website
├── src/
│   ├── config/
│   │   └── db.js            # connects to MongoDB
│   ├── models/
│   │   └── Item.js          # your Mongoose schema(s)
│   ├── controllers/
│   │   └── itemController.js
│   ├── routes/
│   │   └── itemRoutes.js
│   ├── middleware/
│   │   └── errorHandler.js  # 404 + error handler
│   ├── app.js               # creates the Express app
│   └── server.js            # connects DB, then app.listen()
├── docs/
│   └── screenshots/         # your API screenshots (committed)
├── .env.example
├── .gitignore               # node_modules/ and .env
├── package.json
└── README.md
```

## API Test Log

### 1. Create an Expense — `POST /api/expenses`
* **Request:** `POST http://localhost:3000/api/expenses`
* **Headers:** `Content-Type: application/json`
* **Body:**
```json
{
    "title": "Citi Bike",
    "amount": 5.0,
    "category": "transport",
    "isEssential": true,
    "notes": "ride central park"
}
// Response (201 Created)
{
    "amount": 5,
    "title": "Citi Bike",
    "category": "transport",
    "date": "2026-12-15T05:22:59.534Z",
    "isEssential": true,
    "notes": "ride central park",
    "_id": "6b20ceb3671aa4c244c6632c",
    "createdAt": "2026-12-15T05:22:59.535Z",
    "updatedAt": "2026-12-15T05:22:59.535Z",
    "__v": 0
}


### 2. READ an Expense by id — `GET /api/expenses/[expense_id]`
** Request:** `POST http://localhost:3000/api/expenses/6b208d889587b829ab583cec`
* **Headers:**
* **Body:**
```json
// Response (200 OK)
{
    "_id": "6b208d889587b829ab583cec",
    "amount": 34,
    "title": "OMNY Weekly Pass",
    "category": "transport",
    "date": "2026-12-15T00:44:56.934Z",
    "isEssential": true,
    "notes": "Tap to pay",
    "createdAt": "2026-12-15T00:44:56.934Z",
    "updatedAt": "2026-12-15T00:51:47.602Z",
    "__v": 0
}

### 3. Update an Expense — `PUT /api/expenses/[expense_id]`
* **Request:** `POST http://localhost:3000/api/expenses/6b208d889587b829ab583cec`
* **Headers:** `Content-Type: application/json`
* **Body:**
```json
{
    "title": "OMNY Weekly Pass",
    "amount": 34.00,
    "category": "transport",
    "isEssential": true,
    "notes": "Tap to pay"
}

// Response (200 OK)
{
    "_id": "6b208d889587b829ab583cec",
    "amount": 34,
    "title": "OMNY Weekly Pass",
    "category": "transport",
    "date": "2026-12-15T00:44:56.934Z",
    "isEssential": true,
    "notes": "Tap to pay",
    "createdAt": "2026-12-15T00:44:56.934Z",
    "updatedAt": "2026-12-15T05:54:14.197Z",
    "__v": 0
}

### 4. Delete an Expense by id — `DELETE /api/expenses/[expense_id]`
** Request:** `DELETE http://localhost:3000/api/expenses/6b208cc49587b829ab583cea`
* **Headers:**
* **Body:**
```json

// Response (200 OK)
{
    "message": "Expense deleted Successfully",
    "id": "6b208cc49587b829ab583cea"
}

### 5. READ all Expenses — `GET /api/expenses/`
** Request:** `POST http://localhost:3000/api/expenses`
* **Headers:**
* **Body:**
```json
// Response (200 OK)
[
    {
        "_id": "6b20ceb3671aa4c244c6632c",
        "amount": 5,
        "title": "Citi Bike",
        "category": "transport",
        "date": "2026-12-15T05:22:59.534Z",
        "isEssential": true,
        "notes": "ride central park",
        "createdAt": "2026-12-15T05:22:59.535Z",
        "updatedAt": "2026-12-15T05:22:59.535Z",
        "__v": 0
    },
    {
        "_id": "6b208d889587b829ab583cec",
        "amount": 34,
        "title": "OMNY Weekly Pass",
        "category": "transport",
        "date": "2026-12-15T00:44:56.934Z",
        "isEssential": true,
        "notes": "Tap to pay",
        "createdAt": "2026-12-15T00:44:56.934Z",
        "updatedAt": "2026-12-15T05:54:14.197Z",
        "__v": 0
    },
    {
        "_id": "6b207e3bd453c7d7181b66cd",
        "amount": 5.5,
        "title": "Cappuccino",
        "category": "food",
        "date": "2026-12-14T23:39:39.353Z",
        "isEssential": false,
        "notes": "",
        "createdAt": "2026-12-14T23:39:39.354Z",
        "updatedAt": "2026-12-14T23:39:39.354Z",
        "__v": 0
    }
]

### 6. Error Case 1: 400 Bad Request — `GET /api/expenses/`
** Request:** `POST http://localhost:3000/api/expenses`
* **Headers:**
* **Body:**
```json
{}

// Response (400 Bad Request)
{
    "error": "validation failed",
    "details": [
        "Amount is required",
        "Title is required"
    ]
}

### 7. Error Case 2: 404 Not Found — `GET /api/expenses/[expense_id]`
** Request:** `GET http://localhost:3000/api/expenses/650000000000000000000000`
* **Headers:**
* **Body:**
```json


// Response (404 Not Found)
{
    "error": "Expense not found"
}