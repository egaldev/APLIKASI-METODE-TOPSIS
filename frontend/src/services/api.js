import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3001/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// otomatis kirim JWT
api.interceptors.request.use(
    (config) => {

        const token =
            localStorage.getItem("token");

        if (token) {
            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// ====================
// CRITERIA API
// ====================

export const getCriteria = () =>
    api.get("/criteria");

// ALTERNATIVES

export const getAlternatives = () =>
    api.get("/alternatives");

export default api;