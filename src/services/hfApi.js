import { OpenAI } from "openai";

const HF_TOKEN = import.meta.env.VITE_HF_TOKEN;

// Initialize the OpenAI client with Hugging Face router base URL
const client = new OpenAI({
  baseURL: "https://router.huggingface.co/v1",
  apiKey: HF_TOKEN || "dummy-token", // Fallback to avoid crash if env missing, though API will fail
  dangerouslyAllowBrowser: true // Required for client-side usage of OpenAI SDK
});

const SYSTEM_PROMPT = `You are a helpful dashboard assistant for the Real-Time ISS & News Dashboard.
ONLY answer questions using the provided ISS data and News dashboard context below.
Refuse to answer any unrelated questions politely. Be concise.

CONTEXT:
`;

export const generateChatResponse = async (messages, issData, newsData) => {
  try {
    if (!HF_TOKEN || HF_TOKEN === 'your_huggingface_token_here') {
      return "Error: Hugging Face API token is missing. Please check your .env configuration.";
    }

    // Build context string
    const contextString = `
Current ISS Location: ${issData.locationName}
ISS Speed: ${issData.currentSpeed} km/h
Astronauts in space: ${issData.astronauts?.number || 0} (${issData.astronauts?.people?.map(p => p.name).join(', ')})
Latest News Headlines:
${newsData.articles.slice(0, 5).map(a => `- ${a.title}`).join('\n')}
`;

    const systemMessage = {
      role: "system",
      content: SYSTEM_PROMPT + contextString
    };

    // Prepare messages array for the API
    const apiMessages = [systemMessage, ...messages.map(m => ({ role: m.isUser ? 'user' : 'assistant', content: m.text }))];

    const chatCompletion = await client.chat.completions.create({
      model: "deepseek-ai/DeepSeek-V4-Flash:novita",
      messages: apiMessages,
      max_tokens: 150,
      temperature: 0.3,
    });

    return chatCompletion.choices[0].message.content;
  } catch (error) {
    console.error('Error in AI chat:', error);
    return "I'm having trouble connecting to my brain right now. Please try again later.";
  }
};
