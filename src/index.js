import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { AuthProvider } from "./context/AuthContext";
import { ErrorProvider } from "./context/ErrorContext";
import ErrorBoundary from "./components/old/ErrorBoundary";
import keycloak from "./config/keycloak";

const root = ReactDOM.createRoot(document.getElementById('root'));

const startApp = async () => {
    try {
        const authenticated = await keycloak.init({
            pkceMethod: "S256",
            checkLoginIframe: false,
            onLoad: "check-sso"
        });

        console.log("Keycloak authenticated?", authenticated);

        root.render(
            <React.StrictMode>
                <ErrorBoundary>
                    <ErrorProvider>
                        <AuthProvider>
                            <App />
                        </AuthProvider>
                    </ErrorProvider>
                </ErrorBoundary>
            </React.StrictMode>
        );
    } catch (e) {
        console.error("Keycloak init failed", e);
    }
};

startApp();
