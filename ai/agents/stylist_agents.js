const { getUserProfile } = require("../tools/profile_tools");
const { getUserWardrobe } = require("../tools/wardrobe_tools");

const {
    generateWithTools
} = require("../service/ai_service");

const SYSTEM_PROMPT = require("../prompts/stylist_prompts");


const tools = [
    {
        type: "function",
        function: {
            name: "getUserProfile",
            description:
                "Fetch the user's profile information such as preferred style, body type, gender, age, height, and other styling preferences.",
            parameters: {
                type: "object",
                properties: {},
                additionalProperties: false
            }
        }
    },

    {
        type: "function",
        function: {
            name: "getUserWardrobe",
            description:
                "Fetch the user's complete wardrobe including clothing categories, subcategories, colors, patterns, and other available wardrobe information.",
            parameters: {
                type: "object",
                properties: {},
                additionalProperties: false
            }
        }
    }
];


const stylistAgent = async ({
    userId,
    userPrompt
}) => {

    const messages = [
        {
            role: "system",
            content: SYSTEM_PROMPT
        },
        {
            role: "user",
            content: userPrompt
        }
    ];

    while (true) {

        const response = await generateWithTools({
            messages,
            tools
        });

        console.log(response);

        const assistantMessage = response.choices[0].message;

        messages.push(assistantMessage);

        // No tool call → LLM has produced final response
        if (!assistantMessage.tool_calls?.length) {
            return assistantMessage.content;
        }

        for (const toolCall of assistantMessage.tool_calls) {

            const toolName = toolCall.function.name;

            let toolResult;

            if (toolName === "getUserProfile") {

                toolResult = await getUserProfile(userId);

            } else if (toolName === "getUserWardrobe") {

                toolResult = await getUserWardrobe(userId);

            } else {

                toolResult = {
                    error: `Unknown tool: ${toolName}`
                };
            }

            messages.push({
                role: "tool",
                tool_call_id: toolCall.id,
                content: JSON.stringify(toolResult)
            });
        }
    }
};


module.exports = stylistAgent;