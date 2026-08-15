const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});


const generateWithTools = async ({
    messages,
    tools
}) => {

    return await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",

        messages,

        tools,

        tool_choice: "auto",

        temperature: 0.3
    });
};


module.exports = {
    generateWithTools
};