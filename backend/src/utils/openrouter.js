import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPEN_ROUTER_KEY,
    baseURL: "https://openrouter.ai/api/v1"
})

export default client;
