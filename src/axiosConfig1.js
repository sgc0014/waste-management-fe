import axios from 'axios';

export const API = 'https://bi.projaix.com/';

const axios1 = axios.create({
  baseURL: API
});

export default axios1;
