# 🚀 Redis Caching with Express.js

A simple project demonstrating how **Redis caching** significantly improves API response times in an **Express.js** application.

The project fetches data from the JSONPlaceholder API and compares response latency **with and without Redis caching**.

---

## 📌 Overview

Caching is the process of storing copies of frequently accessed data in a temporary, high-speed storage layer (typically RAM) to reduce retrieval time and improve application performance.

This project demonstrates:

- Fetching data directly from an external API.
- Storing API responses in Redis.
- Serving subsequent requests from Redis cache.
- Comparing performance between cached and non-cached requests.

---

## 🛠 Tech Stack

| Technology          | Purpose              |
| ------------------- | -------------------- |
| Node.js             | JavaScript Runtime   |
| Express.js          | Backend Server       |
| Axios               | HTTP Client          |
| Redis               | In-Memory Cache      |
| Docker              | Redis Container      |
| JSONPlaceholder API | External Data Source |
|Post Man| To test and manage API Calls|

---

## 📂 Project Structure

```bash
.
├── app.js
├── server.js
├── graph.png
├── package.json
└── README.md
```

---

## ⚙️ Prerequisites

Make sure the following are installed:

- Node.js
- Docker Desktop
- npm

---

## 🐳 Running Redis using Docker

Start a Redis container:

```bash
docker run --name redis/redis-stack-server:latest \
-p 6379:6379 \
-d redis
```

Verify that Redis is running:

```bash
docker ps
```

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/Saikasote/redis-caching-experiment.git
cd redis-caching-experiment
```

Install dependencies:

```bash
npm install
```

---

## ▶️ Running the Application

Start the server:

```bash
node server.js
```

Output:

```bash
🚀 Server is running on port 5000
Connected to Redis
```

---

## 🌐 API Endpoints

### 1️⃣ Health Check

```http
GET /
```

Response:

```text
Working
```

---

### 2️⃣ Without Redis Caching

```http
GET /data
```

This endpoint fetches data directly from JSONPlaceholder every time a request is made.

Example:

```bash
http://localhost:5000/data
```

---

### 3️⃣ With Redis Caching

```http
GET /data_redis
```

Workflow:

1. Check Redis cache.
2. If data exists → Return cached response.
3. If data does not exist → Fetch from API.
4. Store response in Redis for 1 hour.
5. Return response.

Example:

```bash
http://localhost:5000/data_redis
```

Console Output:

```bash
🐢 Cache Miss!
⚡ Cache Hit!
```

---

## 📊 Performance Comparison

Ten requests were executed with and without Redis caching.

| Request No | Without Redis | With Redis |
| ---------- | ------------- | ---------- |
| 1          | 1.65 s        | 1.48 s     |
| 2          | 3.29 s        | 9 ms       |
| 3          | 1.90 s        | 24 ms      |
| 4          | 1.03 s        | 5 ms       |
| 5          | 1.77 s        | 5 ms       |
| 6          | 659 ms        | 5 ms       |
| 7          | 1.40 s        | 5 ms       |
| 8          | 1.62 s        | 5 ms       |
| 9          | 1.09 s        | 6 ms       |
| 10         | 2.40 s        | 5 ms       |

---

## 📈 Latency Comparison

![Comparison Graph](graph.png)

---

## 🎯 Results

- Initial request experiences a cache miss.
- Subsequent requests are served directly from Redis.
- Redis reduces response time from seconds to a few milliseconds.
- Significant performance improvements are observed for repeated requests.

---

## ✅ Conclusion

Redis caching drastically improves API performance by reducing latency and minimizing repeated external API calls.

This experiment clearly demonstrates how integrating Redis into backend applications can enhance scalability and user experience.

---

## 📚 Future Improvements

- Implement cache invalidation strategies.
- Add cache statistics monitoring.
- Use Redis Streams.
- Add rate limiting using Redis.
- Containerize the entire application using Docker Compose.
- Implement distributed caching.

---

## 👨‍💻 Author

**Sairaj Nandkishor Kasote**

If you found this project useful, feel free to ⭐ the repository.
