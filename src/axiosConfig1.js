import axios from 'axios';

export const API = 'http://192.168.1.73:8000';

const axios1 = axios.create({
  baseURL: API
});

export default axios1;
