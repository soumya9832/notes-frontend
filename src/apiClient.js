import axios from "axios";

const API = axios.create({
  baseURL:
    process.env.NODE_ENV === "production"
      ? "https://notes-backend-production-7aec.up.railway.app"
      : "http://localhost:8080",
});

export default API;
