import axios from "axios";

export const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ??
    (process.env.NODE_ENV === "production" ? "/api/v1" : "http://localhost:5001/api/v1"),
  headers: {
    "Content-Type": "application/json",
  },
});
