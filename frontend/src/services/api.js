import axios from 'axios';
import Cookies from 'js-cookie';

const API = axios.create({
  // Point this to your backend server
  baseURL: 'http://localhost:5000/api', 
});

// Automatically attach the JWT token to every request if the user is logged in
API.interceptors.request.use((req) => {
  const token = Cookies.get('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;