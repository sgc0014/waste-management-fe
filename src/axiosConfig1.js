import axios from 'axios';

export const API = 'http://193.122.157.204:8000/';

const axios1 = axios.create({
  baseURL: API
});

export default axios1;
