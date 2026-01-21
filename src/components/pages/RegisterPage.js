import React, {useContext, useEffect, useState} from 'react';
import { Button, Container, TextField, Box } from "@mui/material";
import { AuthContext } from "../../context/AuthContext";
import {DateField, DesktopDatePicker, LocalizationProvider} from '@mui/x-date-pickers';
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import keycloak from "../../config/keycloak";
import api from "../../api/UseAxiosErrorInterceptor";

const RegisterPage = ({ setActiveComponent }) => {
    const { setUser, authenticated, user } = useContext(AuthContext);
    const [keycloakId, setKeycloakId] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [surname, setSurname] = useState('');
    const [email, setEmail] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState(null);

    useEffect(() => {
        const sub = keycloak.tokenParsed?.sub;
        if (sub) {
            setKeycloakId(sub);
        }
    }, []);

    useEffect(() => {
        if (user) {
            setActiveComponent("main");
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        await api.post("/authorization/register", {
            keycloakId,
            "login": keycloakId,
            firstName,
            lastName,
            surname,
            email,
            dateOfBirth
        });

        setUser(null);
        await keycloak.login({ redirectUri: window.location.origin });
        setActiveComponent("main");
    };

    return (
        <Container maxWidth="sm">
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '100vh'
                }}
            >
                <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                    <TextField
                        label="Keycloak ID"
                        value={keycloakId}
                        fullWidth
                        margin="normal"
                        disabled
                    />
                    <TextField
                        label="First name"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        fullWidth
                        margin="normal"
                        required
                        />
                    <TextField
                        label="Surname"
                        type="text"
                        value={surname}
                        onChange={(e) => setSurname(e.target.value)}
                        fullWidth
                        margin="normal"
                        required
                    />
                    <TextField
                        label="Last name"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        fullWidth
                        margin="normal"
                        required
                    />
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DesktopDatePicker
                            sx={{ width: '100%', marginTop: 2, marginBottom: 1 }}
                            label="Date of birth"
                            inputFormat="dd/MM/yyyy"
                            value={dateOfBirth}
                            slotProps={{
                                textField: {
                                    required: true,
                                },
                            }}
                            onChange={(newValue) => setDateOfBirth(newValue)}
                            renderInput={(params) => <TextField {...params} fullWidth margin="normal" required />}
                        />
                    </LocalizationProvider>

                    <TextField
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        fullWidth
                        margin="normal"
                        required
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2 }}
                    >
                        Register
                    </Button>
                </form>
            </Box>
        </Container>
    );
};

export default RegisterPage;
