/// <reference types="vite/client" />
import axios from "axios";

const axiosInstance = axios.create({
  withCredentials: true,
  baseURL: import.meta.env.VITE_API_URL,
});

export const api = axiosInstance;
export { axiosInstance };
