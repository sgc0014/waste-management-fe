import axios from "axios";
import jwt_decode from "jwt-decode";

const axios1 = axios.create({
  baseURL: "https://api.genio.co.il/api/",
});

axios1.interceptors.request.use((config: any) => {
  const token = localStorage.getItem("token");
  const decoded = jwt_decode(token);
  console.log("decoded token ==> ", decoded);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    // localStorage.clear(); // use this if needed. this will remove all items from localstorage
    delete axios1.defaults.headers.common.Authorization;
  }
  return config;
});

axios1.defaults.headers.post["Content-Type"] = "application/json";
axios1.defaults.headers.common["Authorization"] = "AUTH_TOKEN";

export default axios1;
