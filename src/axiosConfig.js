import axios from "axios";

export const API = process.env.REACT_APP_BASE_API_URL;

const axios1 = axios.create({
  baseURL: process.env.REACT_APP_BASE_API_URL,
  headers:{
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache',
    'Expires': '0',
  }
});

axios1.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    localStorage.clear(); // use this if needed. this will remove all items from localstorage
    delete axios1.defaults.headers.common.Authorization;
  }
  return config;
});

axios1.defaults.headers.post["Content-Type"] = "application/json";
axios1.defaults.headers.common["Authorization"] = "AUTH_TOKEN";

export default axios1;
