import axios from "axios";

const API = axios.create({
  baseURL: "https://metalmaster-back-end.onrender.com/api",  // 👈 backend la run aagura port ku match aaganum
});

// Automatically add token if exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  console.log("TOken from storage -->> ", token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
