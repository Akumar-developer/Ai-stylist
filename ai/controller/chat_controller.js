const stylistAgent = require("../agents/stylist_agents");


const chatWithStylist = async (req, res) => {
    try {

        // userId comes from JWT middleware
        const userId = req.headers["x-user-id"];

        const { message } = req.body;


        // Validate userId
        if (!userId) {
            return res.status(401).json({
                message: "User ID missing"
            });
        }


        // Validate user message
        if (!message || typeof message !== "string") {
            return res.status(400).json({
                message: "Message is required"
            });
        }


        // Call AI stylist agent
        const result = await stylistAgent({
            userId,
            userPrompt: message
        });


        // Agent returns JSON string
        let recommendation;

        try {
            recommendation = JSON.parse(result);
        } catch (error) {

            console.error(
                "Invalid LLM JSON:",
                result
            );

            return res.status(502).json({
                message: "AI returned an invalid response"
            });
        }


        return res.status(200).json({
            success: true,
            data: recommendation
        });

    } catch (error) {

        console.error(
            "AI Controller Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to generate recommendation"
        });
    }
};


module.exports = {
    chatWithStylist
};