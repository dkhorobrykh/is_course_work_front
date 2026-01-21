import { createContext, useEffect, useState } from "react";
import keycloak from "../config/keycloak";
import api from "../api/UseAxiosErrorInterceptor";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [authenticated, setAuthenticated] = useState(false);

    const fetchUserInfo = async () => {
        try {
            const { data } = await api.get("/user");
            setUser(data);
            return true;
        } catch (e) {
            if (e.response?.status === 404) {
                return false;
            }
            throw e;
        }
    };

    const register = async (username, password, firstName, lastName, surname, dateOfBirth, email, keycloakId) => {
        try {
            const response = await axios.post(`${BASE_API_URL}/authorization/register`, {login: username, password: password, firstName, lastName, surname, dateOfBirth, email, keycloakId});
            setSuccess({message: `User registered: ${firstName} ${lastName}. Please log in.`});
            return response;
        } catch (error) {
            const errorName = error.response.data['error'];

            if (errorName === "VALIDATION_EXCEPTION")
                setError({message: error.response.data['details']});
            else
                setError(error.response.data);
            console.error('Ошибка при регистрации:', error);
        }

        return null;
    };

    const login = async () => {
        try {
            await keycloak.login(); // откроет Keycloak логин
            setAuthenticated(true);
            await fetchUserInfo();
        } catch (e) {
            console.error("Login failed", e);
        }
    };

    const logout = () => {
        keycloak.logout({ redirectUri: window.location.origin });
        setUser(null);
        setAuthenticated(false);
    };


    // если пользователь уже залогинен (refresh страницы)
    useEffect(() => {
        if (keycloak.authenticated) {
            setAuthenticated(true);
            fetchUserInfo();
        }
    }, []);

    // прокидываем token для API
    useEffect(() => {
        if (authenticated && keycloak.token) {
            api.defaults.headers.common["Authorization"] = `Bearer ${keycloak.token}`;
            fetchUserInfo();
        }
    }, [authenticated]);

    return (
        <AuthContext.Provider value={{ user, login, logout, register, authenticated, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};
