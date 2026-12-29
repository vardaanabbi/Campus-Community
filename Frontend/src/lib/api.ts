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

export const apiClient = axios.create({  //creating client of axios with some config
    timeout: 15000,  // setting timeout for the request  , aborts if req takes longer than 15 sec 
    headers: {
        "Content-Type": "application/json", // tells server that req is of type json body 
    },
});

apiClient.interceptors.request.use((config) => {  // interceptor is something that runs before the request is sent / use this when u want to modify the req or add something to it before sending it 
    if (!config.baseURL) {  // all the info before ending result is in config
        config.baseURL = getApiBaseUrl(); // if baseURL is not set already set it to the baseURL from .env
    }
    return config;  // always have to return the config after modification while using interceptors 
});
