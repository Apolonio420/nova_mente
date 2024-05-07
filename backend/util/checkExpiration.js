const axios = require('axios');

async function checkIfExpired(url) {
    try {
        await axios.head(url);
        return false;  // La imagen está disponible
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return true;  // La imagen no está disponible
        }
        return false;  // Otros errores no necesariamente significan que la imagen expiró
    }
}

module.exports = {
    checkIfExpired
};