import axios from "axios";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || (
    import.meta.env.DEV
        ? "http://localhost:3000"
        : "https://interviewly-1-wqfy.onrender.com"
)

const api = axios.create({
    baseURL: apiBaseUrl,
    withCredentials: true
})

export default api
