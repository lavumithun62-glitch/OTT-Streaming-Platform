import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  const apiKey = localStorage.getItem("apiKey");

  console.log("Interceptor running...");
  console.log("Token:", token);
  console.log("API Key:", apiKey);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (apiKey) {
    config.headers["X-API-Key"] = apiKey;
  }

  console.log("Headers:", config.headers);

  return config;
});

export default API;