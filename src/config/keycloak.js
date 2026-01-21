import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
    url: "http://host.docker.internal:8080",
    realm: "refactoring",
    clientId: "frontend"
});

export default keycloak;