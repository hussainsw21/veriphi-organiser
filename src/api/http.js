// src/api/http.js
import axios from "axios";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://veriphi-backend.onrender.com",
  timeout: 10000,
});

export default http;
