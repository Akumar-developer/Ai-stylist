const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const generateRecommendation = async ({
    systemPrompt,
    userPrompt,
    context
}) => {

    const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",

        messages: [
            {
                role: "system",
                content: systemPrompt
            },
            {
                role: "user",
                content: `
User Profile:
${JSON.stringify(context.profile)}

User Wardrobe:
${JSON.stringify(context.wardrobe)}

User Request:
${userPrompt}
                `
            }
        ],

        temperature: 0.3,

        response_format: {
            type: "json_object"
        }
    });

    return response.choices[0].message.content;
};

module.exports = {
    generateRecommendation
};