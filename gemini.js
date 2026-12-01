const { GoogleGenAI } = require("@google/genai");

// Initialize GoogleGenAI client using the API key loaded from environment variables
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const MODELS = [
  "gemini-flash-lite-latest",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.6-flash",
];

const SYSTEM_INSTRUCTION =
  "You are a concise, helpful AI tutor assisting students with their doubts on the EDUBRIDGE platform. Keep your explanations clear, accurate, easy to understand, and concise. Respond in PLAIN TEXT only. Do not use Markdown formatting (no asterisks **, hashtags #, dashes ---, or bullet symbols *). Use standard newlines/line breaks for paragraphs or lists. Keep math formulas simple and in standard plain text (do not use LaTeX).";

const RETRYABLE_STATUSES = new Set([404, 429, 500, 503]);

async function getAnswer(question, image) {
  const promptText =
    question && question.trim()
      ? question.trim()
      : "Please solve or explain the problem shown in this image.";

  let contents = [promptText];

  if (image && image.data && image.mimeType) {
    let base64Data = image.data;
    if (base64Data.includes("base64,")) {
      base64Data = base64Data.split("base64,")[1];
    }
    contents = [
      {
        inlineData: {
          mimeType: image.mimeType,
          data: base64Data
        }
      },
      promptText
    ];
  }

  let lastError;
  for (const model of MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        }
      });

      return response.text;
    } catch (error) {
      lastError = error;
      console.warn(`Gemini model ${model} failed (${error.status || error.message}): trying fallback...`);
      if (!RETRYABLE_STATUSES.has(error.status)) {
        throw error;
      }
    }
  }

  console.error("All Gemini models failed:", lastError);
  throw lastError;
}

module.exports = getAnswer;