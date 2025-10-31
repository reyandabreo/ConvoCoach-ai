

import { GoogleGenAI, Type } from "@google/genai";
import { SessionReportData, TranscriptEntry } from '../types';

const reportSchema = {
    type: Type.OBJECT,
    properties: {
        clarityAndDelivery: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.NUMBER, description: "Score from 0 to 100 for this category." },
                pace: {
                    type: Type.OBJECT,
                    properties: {
                        wpm: { type: Type.NUMBER, description: "Average words per minute for the user." },
                        feedback: { type: Type.STRING, description: "Actionable feedback on the user's speaking pace." },
                    },
                    required: ["wpm", "feedback"],
                },
                fillerWords: {
                    type: Type.OBJECT,
                    properties: {
                        count: { type: Type.NUMBER, description: "Total count of filler words used by the user." },
                        words: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of filler words used." },
                        feedback: { type: Type.STRING, description: "Feedback on filler word usage." },
                    },
                    required: ["count", "words", "feedback"],
                },
                pronunciation: {
                    type: Type.OBJECT,
                    properties: {
                        words: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Top 3-5 mispronounced words." },
                        feedback: { type: Type.STRING, description: "Feedback on pronunciation." },
                    },
                    required: ["words", "feedback"],
                },
            },
            required: ["score", "pace", "fillerWords", "pronunciation"],
        },
        fluencyAndLanguage: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.NUMBER, description: "Score from 0 to 100 for this category." },
                grammar: {
                    type: Type.OBJECT,
                    properties: {
                        errors: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    incorrect: { type: Type.STRING, description: "The user's incorrect phrase." },
                                    correct: { type: Type.STRING, description: "The corrected phrase." },
                                    explanation: { type: Type.STRING, description: "Explanation of the grammar rule." },
                                },
                                required: ["incorrect", "correct", "explanation"],
                            }
                        },
                        feedback: { type: Type.STRING, description: "Overall feedback on grammar." }
                    },
                    required: ["errors", "feedback"]
                },
                vocabulary: {
                    type: Type.OBJECT,
                    properties: {
                        upgrades: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    original: { type: Type.STRING, description: "The user's original word/phrase." },
                                    suggestion: { type: Type.STRING, description: "A suggested vocabulary upgrade." },
                                },
                                required: ["original", "suggestion"],
                            }
                        },
                        feedback: { type: Type.STRING, description: "Feedback on vocabulary richness and usage." }
                    },
                    required: ["upgrades", "feedback"]
                }
            },
             required: ["score", "grammar", "vocabulary"],
        },
        conversationalSkills: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.NUMBER, description: "Score from 0 to 100 for this category." },
                flowAndCoherence: {
                    type: Type.OBJECT,
                    properties: {
                        feedback: { type: Type.STRING, description: "Feedback on conversational flow." },
                    },
                    required: ["feedback"],
                },
                turnTaking: {
                    type: Type.OBJECT,
                    properties: {
                        user: { type: Type.NUMBER, description: "Percentage of user talk time." },
                        ai: { type: Type.NUMBER, description: "Percentage of AI talk time." },
                        feedback: { type: Type.STRING, description: "Feedback on turn-taking balance." },
                    },
                    required: ["user", "ai", "feedback"],
                },
                questionRatio: {
                     type: Type.OBJECT,
                     properties: {
                        user: { type: Type.NUMBER, description: "Number of questions asked by the user." },
                        ai: { type: Type.NUMBER, description: "Number of questions asked by the AI." },
                        feedback: { type: Type.STRING, description: "Feedback on user's engagement via questions." },
                     },
                     required: ["user", "ai", "feedback"],
                }
            },
            required: ["score", "flowAndCoherence", "turnTaking", "questionRatio"],
        },
        overallFeedback: { type: Type.STRING, description: "A summary of the user's performance with encouraging remarks." }
    },
    required: ["clarityAndDelivery", "fluencyAndLanguage", "conversationalSkills", "overallFeedback"]
};

export const generateSessionReport = async (transcript: TranscriptEntry[]): Promise<SessionReportData> => {
  // Fix: Use process.env.VITE_API_KEY to get the API key as per the coding guidelines.
  const apiKey = (import.meta as any).env?.VITE_API_KEY || (import.meta as any).env?.VITE_GEMINI_API_KEY;
  if (!apiKey) {
      throw new Error("API_KEY environment variable not set.");
  }
  const ai = new GoogleGenAI({ apiKey });
  const formattedTranscript = transcript.map(entry => `${entry.speaker.toUpperCase()}: ${entry.text}`).join('\n');

  const prompt = `
    You are an expert English conversation coach. Analyze the following conversation transcript between a 'USER' and an 'AI' conversation partner. Provide a detailed, constructive, and encouraging assessment of the USER's performance. Focus ONLY on the USER's speech.

    Transcript:
    ---
    ${formattedTranscript}
    ---

    Based on the transcript, generate a comprehensive report in JSON format. The report should cover the following areas:
    1.  **Clarity & Delivery:** Evaluate pace, filler words, and identify potential pronunciation issues based on common misspellings or awkward phrasing in the transcript.
    2.  **Fluency & Language:** Assess grammar, syntax, and vocabulary richness. Suggest specific improvements and vocabulary upgrades.
    3.  **Conversational Skills:** Analyze the flow, turn-taking balance, and whether the user asked engaging questions.
    4.  **Overall Feedback:** Provide a positive and motivating summary.

    Calculate scores for each category from 0-100 based on the user's performance.
    Return ONLY the JSON object that adheres to the provided schema.
  `;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: reportSchema,
        },
    });

    const reportJsonString = response.text;
    const report = JSON.parse(reportJsonString);
    
    return report as SessionReportData;
  } catch (error) {
    console.error("Error generating session report:", error);
    throw new Error("Failed to generate session report.");
  }
};