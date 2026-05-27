# Full Stack Mini Calculator

A simple calculator web application built using HTML, JavaScript, Node.js, and Express.

This project performs basic arithmetic operations by sending requests from the frontend to a backend server and displaying the result in the browser.

## Features

- Addition
- Subtraction
- Multiplication
- Division
- Input validation
- Division by zero handling
- HTTP API communication using fetch()

## Tech Stack

- HTML
- JavaScript
- Node.js
- Express.js

## Project Structure

```
project/
│
├── index.html
├── index.js
├── package.json
├── package-lock.json
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node index.js
```

Open in browser:

```txt
http://localhost:3002
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /sum/:a/:b | Add two numbers |
| GET | /sub/:a/:b | Subtract two numbers |
| GET | /mul/:a/:b | Multiply two numbers |
| GET | /div/:a/:b | Divide two numbers |

Example:

```txt
GET /sum/10/5
```

Response:

```json
{
  "ans": 15
}
```

## Learning Goals

- Understand client-server communication
- Learn Express routing
- Work with HTTP requests and responses
- Use fetch() to connect frontend and backend
- Build a basic full stack application
