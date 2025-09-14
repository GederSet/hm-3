import axios from 'axios'

const BASE_URL = import.meta.env.VITE_BASE_URL
const API_TOKEN = import.meta.env.VITE_API_TOKEN

// axios instance с базовой конфигурацией
export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_TOKEN}`,
  },
})
