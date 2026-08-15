const axios = require("axios");

const getUserWardrobe = async (userId) => {
    try {
        const response = await axios.get(
            `http://localhost:3003/internal/wardrobe/${userId}`
        );

        return response.data;

    } catch (error) {
        console.error(
            "Wardrobe Service Error:",
            error.response?.data || error.message
        );

        throw new Error("Unable to fetch user wardrobe");
    }
};

module.exports = {
    getUserWardrobe
};