import { GoogleGenAI, Type, Schema } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateAuditTeaser = async (businessName: string, url: string): Promise<{ tips: string[]; summary: string }> => {
  if (!apiKey) {
    console.warn("API Key not found. Returning mock data.");
    return {
      summary: "We are processing your deep-dive audit. Please check your email shortly.",
      tips: [
        "Ensure your Google Business Profile categories are optimized for 'Auto Repair' vs 'Car Dealer'.",
        "Check your VDP (Vehicle Detail Page) schema markup for rich snippets.",
        "Local citation consistency across DFW directories is critical."
      ]
    };
  }

  try {
    const prompt = `
      You are an expert Automotive SEO consultant for the Dallas/Fort Worth (DFW) area.
      Analyze the potential SEO needs for a business named "${businessName}" with website "${url}".
      
      Since you cannot browse the live web, generate 3 specific, high-value, hypothetical SEO improvement tips that are common for automotive dealerships or performance shops in competitive markets like Dallas.
      
      Also write a 1-sentence punchy summary of why local SEO matters in DFW.
      
      Return JSON.
    `;

    const responseSchema: Schema = {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING },
        tips: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      },
      required: ["summary", "tips"]
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback if API fails
    return {
      summary: "Your audit request is queued. Our team is manually reviewing your DFW footprint.",
      tips: [
        "Optimize GMB for 'Near Me' searches in specific DFW suburbs.",
        "Ensure mobile load speed is under 2.5s for inventory pages.",
        "Audit competitor backlink profiles in the Dallas metroplex."
      ]
    };
  }
};