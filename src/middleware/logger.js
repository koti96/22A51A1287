// src/middleware/logger.js

const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs";

// IMPORTANT: Replace this with the actual token you received
const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrb3Rlc3dhcmFyYW9pcHBpbGk3NkBnbWFpbC5jb20iLCJleHAiOjE3NTU2Njk1MjksImlhdCI6MTc1NTY2ODYyOSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjZiNjk5YTJjLTYyOGUtNDg3YS1hZTU5LTE1MDkyYjVhMmVlYyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImtvdGVzd2FyYXJhbyIsInN1YiI6ImNhODJiZmRjLTdkYTctNDhlOS1iMmQyLWYzMDBlMDg3NWE4ZiJ9LCJlbWFpbCI6ImtvdGVzd2FyYXJhb2lwcGlsaTc2QGdtYWlsLmNvbSIsIm5hbWUiOiJrb3Rlc3dhcmFyYW8iLCJyb2xsTm8iOiIyMmE1MWExMjg3IiwiYWNjZXNzQ29kZSI6IldxVXhUWCIsImNsaWVudElEIjoiY2E4MmJmZGMtN2RhNy00OGU5LWIyZDItZjMwMGUwODc1YThmIiwiY2xpZW50U2VjcmV0IjoidWNkZ2VDeWFOSmV2V1VNWSJ9.JBX1CJ5LVjWzxRDyBHtTSi9cj1yMezzW3lsnZD0r3bg"; // <-- PASTE YOUR TOKEN HERE

export const log = async (level, pkg, message) => {
  try {
    await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        stack: "frontend",
        level,
        package: pkg,
        message,
      }),
    });
  } catch (error) {
    console.error("Error in logging middleware:", error);
  }
};
