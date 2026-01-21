import axios from "axios";
import keycloak from "../config/keycloak";
import { BASE_API_URL } from "../config/config";

const api = axios.create({
    baseURL: BASE_API_URL,
});

api.interceptors.request.use(async (config) => {
    if (keycloak.token) {
        keycloak.updateToken(30);
        config.headers.Authorization = `Bearer ${keycloak.token}`;
    }
    return config;
});

export default api;
