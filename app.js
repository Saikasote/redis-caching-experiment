const axios = require("axios");
const express = require("express");
const redis = require("redis");

const app = express();
const redisClient = redis.createClient({
  url: "redis://localhost:6379",
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));
redisClient.on("connect", () => console.log("Connected to Redis"));

(async () => {
  try {
    await redisClient.connect();
  } catch (err) {
    console.error("Failed to connect to Redis server:", err.message);
  }
})();

app.get("/", (req, res) => {
  res.send("Working");
});

app.get("/data", async (req, res) => {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/comments",
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/data_redis", async (req, res) => {
  const cacheKey = "comments_data";
  try {
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      console.log("⚡ Cache Hit!");
      return res.json(JSON.parse(cachedData));
    }
    console.log("🐢 Cache Miss!");
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/comments",
    );
    await redisClient.set(cacheKey, JSON.stringify(response.data), {
      EX: 3600,
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = app;
