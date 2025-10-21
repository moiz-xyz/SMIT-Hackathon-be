// // Placeholder for Gemini AI integration
// export async function analyzeWithGemini(fileUrl) {
//   // In real version, you’ll call Gemini API here
//   // For now, just return a mock summary
//   return {
//     englishSummary: "Your blood test report looks normal. No major issues found.",
//     romanUrduSummary: "Aapki report theek lagti hai, koi bara masla nahi mila.",
//     highlights: ["WBC slightly high", "Hb normal"],
//     suggestedQuestions: [
//       "Doctor se poochein: WBC high hone ki wajah kya hai?",
//       "Kya repeat test zaruri hai?",
//     ],
//     suggestions: {
//       foodsToAvoid: ["Oily food"],
//       foodsToEat: ["Fruits, vegetables"],
//       homeRemedies: ["Pani zyada piyein"],
//     },
//   };
// }



// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// export const generateInsight = async (reportText) => {
//   try {
//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//     const prompt = `
//     Analyze this health report and summarize it into 3-4 key insights.
//     Focus on health indicators, potential risks, and actionable suggestions.
//     Report content: ${reportText}
//     `;

//     const result = await model.generateContent(prompt);
//     return result.response.text();
//   } catch (error) {
//     console.error("Gemini API Error:", error.message);
//     throw new Error("Failed to generate AI insight");
//   }
// };













// backend/src/utils/gemini.js
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Analyze a report or file using Gemini AI
 * @param {string} fileUrl - The URL of the file uploaded to Cloudinary
 * @returns {Promise<Object>} AI insights
 */
export const analyzeWithGemini = async (fileUrl) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      You are a medical data analyst.
      Analyze the following health report image or document:
      ${fileUrl}
      Provide:
      1. Key findings (short summary)
      2. Possible medical issues (if any)
      3. Recommended next steps
      Keep it short and professional.
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return { summary: text };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return { summary: "AI analysis failed. Please try again later." };
  }
};
