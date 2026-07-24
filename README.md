# Q&A System Backend REST API

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-blue.svg)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14%2B-blue.svg)](https://www.postgresql.org/)
[![License: ISC](https://img.shields.io/badge/License-ISC-yellow.svg)](https://opensource.org/licenses/ISC)

A robust, production-ready RESTful Backend API for a **Questions & Answers (Q&A)** platform with real-time voting capabilities. Built with **Node.js**, **Express.js**, and **PostgreSQL**.

---

## 📋 Table of Contents

- [Project Description](#-project-description)
- [Technologies Used](#-technologies-used)
- [Features](#-features)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the Application](#running-the-application)
- [API Documentation & Endpoints](#-api-documentation--endpoints)
- [Testing](#-testing)
- [License](#-license)
- [Author & Credits](#-author--credits)

---

## 📖 Project Description

The **Q&A System Backend API** solves the problem of organizing user-generated questions and answers in a community platform. It allows users to ask questions categorized by subjects (such as Software, Food, Travel, Science), provide detailed answers (up to 300 characters), upvote/downvote questions and answers, and search questions by title or category.

### Key Highlights:
- **Relational Data Integrity**: Built with PostgreSQL featuring foreign key cascades (`ON DELETE CASCADE`) to automatically clean up answers when a parent question is deleted.
- **Middleware Validation**: Dedicated Express validation middlewares for request bodies, character limits, and voting values.
- **Grouped Routing**: Uses Express Routers (`/questions` and `/answers`) for clean endpoint modularization.

---

## 🛠️ Technologies Used

- **Language & Runtime**: Node.js (ES Modules `.mjs`)
- **Web Framework**: Express.js
- **Database**: PostgreSQL
- **Database Client**: `pg` (node-postgres connection pool)
- **Environment Management**: `dotenv`
- **Development Tooling**: `nodemon`

---

## ✨ Features

- ❓ **Questions Management**: Create, read all, read by ID, update, and delete questions.
- 🔍 **Search & Filter**: Search questions dynamically by `title` and/or `category` (case-insensitive `ILIKE`).
- 💬 **Answers Management**: Add answers (max 300 characters) to specific questions, view all answers for a question, and delete all answers.
- 🗳️ **Voting System**: Upvote (`+1`) or downvote (`-1`) questions and answers with real-time vote count tracking.
- ⚡ **Cascade Deletion**: Deleting a question automatically purges all related answers in PostgreSQL.

---

## 📁 Project Architecture

```text
backend-skill-checkpoint-express-server/
├── controllers/
│   ├── question.controller.mjs # Controller & DB query logic for Questions
│   └── answer.controller.mjs   # Controller & DB query logic for Answers
├── middlewares/
│   ├── question.middleware.mjs # Request validation middleware for Questions
│   └── answer.middleware.mjs   # Request validation middleware for Answers
├── routes/
│   ├── question.routes.mjs     # Express Router for /questions & nested routes
│   └── answer.routes.mjs       # Express Router for /answers
├── utils/
│   └── db.mjs                  # PostgreSQL Connection Pool configuration
├── .env                        # Local environment configuration
├── .env.example                # Sample environment template
├── app.mjs                     # Express app setup, middleware & route mounting
├── package.json
├── postman_collection.json     # Ready-to-use Postman API collection
└── README.md                   # Project documentation
```

---

## 🚀 Getting Started

Follow these steps to get the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.x or higher)
- [PostgreSQL](https://www.postgresql.org/) (v14.x or higher)
- `npm` (Node Package Manager)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd backend-skill-checkpoint-express-server
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Environment Variables

Create a `.env` file in the root directory (or copy from `.env.example`):

```env
PORT=4000
DATABASE_URL=postgresql://your_db_user:your_db_password@localhost:5432/your_db_name
```

### Running the Application

- **Development Mode** (with hot-reloading via `nodemon`):
  ```bash
  npm run dev
  ```

- **Production Mode**:
  ```bash
  npm start
  ```

The server will start running at `http://localhost:4000`.

---

## 📡 API Documentation & Endpoints

### Questions Endpoints (`/questions`)

| Method | Endpoint | Description | Request Body / Params | Status Codes |
|---|---|---|---|---|
| `POST` | `/questions` | Create a new question | Body: `{ "title", "description", "category" }` | `201`, `400`, `500` |
| `GET` | `/questions` | Fetch all questions | - | `200`, `500` |
| `GET` | `/questions/search` | Search questions | Query: `?title=...&category=...` | `200`, `400`, `500` |
| `GET` | `/questions/:questionId` | Fetch question by ID | Param: `questionId` | `200`, `404`, `500` |
| `PUT` | `/questions/:questionId` | Update question by ID | Body: `{ "title", "description", "category" }` | `200`, `400`, `404`, `500` |
| `DELETE` | `/questions/:questionId` | Delete question by ID | Param: `questionId` | `200`, `404`, `500` |
| `POST` | `/questions/:questionId/vote` | Vote on a question | Body: `{ "vote": 1 }` or `{ "vote": -1 }` | `200`, `400`, `404`, `500` |

### Answers Endpoints (`/questions` & `/answers`)

| Method | Endpoint | Description | Request Body / Params | Status Codes |
|---|---|---|---|---|
| `POST` | `/questions/:questionId/answers` | Create an answer | Body: `{ "content" }` (Max 300 chars) | `201`, `400`, `404`, `500` |
| `GET` | `/questions/:questionId/answers` | Fetch all answers for a question | Param: `questionId` | `200`, `404`, `500` |
| `DELETE` | `/questions/:questionId/answers` | Delete all answers for a question | Param: `questionId` | `200`, `404`, `500` |
| `POST` | `/answers/:answerId/vote` | Vote on an answer | Body: `{ "vote": 1 }` or `{ "vote": -1 }` | `200`, `400`, `404`, `500` |

---

## 🧪 Testing

### Postman Collection

Import `postman_collection.json` directly into **Postman** to test all pre-configured endpoints.

---

## 📄 License

This project is open-source and available under the [ISC License](LICENSE).

---

## 👤 Author & Credits

- Developed by Backend Development Team
- Standardized following best practices from [freeCodeCamp's Guide on How to Write a Good README File](https://www.freecodecamp.org/news/how-to-write-a-good-readme-file/).
