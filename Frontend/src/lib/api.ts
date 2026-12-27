import axios from "axios";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

export const getApiBaseUrl = (): string => {
    if (!apiBaseUrl || apiBaseUrl.trim().length === 0) {
        throw new Error(
            "Missing required environment variable: VITE_API_BASE_URL"
        );
    }

    return apiBaseUrl.trim().replace(/\/+$/, "");
};

export const apiClient = axios.create({
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
    },
});

apiClient.interceptors.request.use((config) => {
    if (!config.baseURL) {
        config.baseURL = getApiBaseUrl();
    }
    return config;
});
