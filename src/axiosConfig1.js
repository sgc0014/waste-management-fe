import axios from 'axios';

export const API = "http://129.213.47.213:8080/";

const axios1 = axios.create({
  baseURL: API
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
