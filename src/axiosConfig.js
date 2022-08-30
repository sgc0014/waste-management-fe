import axios from "axios";

const axios1 = axios.create({
    baseURL: "http://132.145.149.69:8000/api/",
});

axios1.interceptors.request.use(
    (config: any) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        // localStorage.clear(); // use this if needed. this will remove all items from localstorage
        delete axios1.defaults.headers.common.Authorization;
      }
      return config;
    },
);

axios1.defaults.headers.post['Content-Type'] = 'application/json';
axios1.defaults.headers.common['Authorization'] = "AUTH_TOKEN";

export default axios1 ;
