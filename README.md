# Full Stack Development – Experiments
## About the Repository

This repository contains practical experiments performed as part of the Full Stack Development course. It covers Node.js fundamentals, event handling, file system operations, HTTP servers, GraphQL, Express.js routing, MongoDB and REST API development.

## Technologies Used

- Node.js
- JavaScript
- Express.js
- MongoDB
- Mongoose
- GraphQL
- HTML

## List of Experiments

### Experiment 1: Event Handling using Node.js

1. Create a custom EventEmitter that triggers `greet` or `exit` events.
2. Simulate DOM-like event handling in Node.js using the events module.
3. Visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

### Experiment 2: File System Operations

Perform CRUD operations on files using the Node.js `fs` module.

### Experiment 3: Basic HTTP Server

Create a basic HTTP server using `http.createServer()` that:
- Responds with "Hello World".
- Returns HTTP headers.
- Displays the appropriate status code.

### Experiment 4: GraphQL API

Set up a basic GraphQL API using Express and `express-graphql`.

### Experiment 5: HTTP Methods and Routing

Create routes in Node.js to handle:
- GET
- POST
- PUT
- DELETE

### Experiment 6: Express.js Server

Create a simple Express.js server that:
- Serves HTML files using the `fs` module.
- Creates `/`, `/about`, and `/contact` routes.
- Serves a separate HTML file for each route.

### Experiment 7: MongoDB Database Setup

Install MongoDB locally or use MongoDB Atlas.

- Create a database named `studentDB`.
- Create a collection named `students`.

### Experiment 8: MongoDB CRUD Operations

Perform the following operations on the `studentDB.students` collection:

- Insert 5 student records.
- Find all students older than 20.
- Update a student's age using the `$set` operator.
- Delete one student record.

### Experiment 9: Student REST API using Express and MongoDB

Create a REST API with the following endpoints:

| HTTP Method | Endpoint | Operation |
|---|---|---|
| POST | `/students` | Add a new student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update a student by ID |
| DELETE | `/students/:id` | Delete a student by ID |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd Sem-3-fsd
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Experiments

Navigate to the respective experiment folder and execute the JavaScript file.

```bash
node filename.js
```

## Learning Outcomes

- Understanding Node.js modules and event handling.
- Working with asynchronous programming and the event loop.
- Performing file operations using the FS module.
- Creating HTTP servers and handling requests.
- Understanding GraphQL and REST APIs.
- Building web servers using Express.js.
- Managing databases using MongoDB.
- Performing CRUD operations using MongoDB and Mongoose.

## Author

**Niharika Sharma**  
B.Tech CSE (Data Science)  
ABES Engineering College