const axios = require("axios");

const getUserProfile = async (userId) => {
    try {
        const response = await axios.get(
            `http://localhost:3002/internal/profile/${userId}`
        );

        return response.data;

    } catch (error) {
        console.error(
            "Profile Service Error:",
            error.response?.data || error.message
        );

        throw new Error("Unable to fetch user profile");
    }
};

module.exports = {
    getUserProfile
};