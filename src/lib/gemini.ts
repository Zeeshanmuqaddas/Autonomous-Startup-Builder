import { GoogleGenAI, Type, Schema } from '@google/genai';
import { StartupPlan } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const startupSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    niche: { type: Type.STRING },
    product: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        description: { type: Type.STRING },
        usp: { type: Type.STRING },
      },
      required: ['name', 'description', 'usp'],
    },
    landing_page: {
      type: Type.OBJECT,
      properties: {
        headline: { type: Type.STRING },
        subheadline: { type: Type.STRING },
        features: { type: Type.ARRAY, items: { type: Type.STRING } },
        cta: { type: Type.STRING },
      },
      required: ['headline', 'subheadline', 'features', 'cta'],
    },
    marketing: {
      type: Type.OBJECT,
      properties: {
        ads: { type: Type.ARRAY, items: { type: Type.STRING } },
        audience: { type: Type.STRING },
        angles: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['ads', 'audience', 'angles'],
    },
    pricing: {
      type: Type.OBJECT,
      properties: {
        price: { type: Type.STRING },
        strategy: { type: Type.STRING },
        margin: { type: Type.STRING },
      },
      required: ['price', 'strategy', 'margin'],
    },
    execution_plan: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: [
    'niche',
    'product',
    'landing_page',
    'marketing',
    'pricing',
    'execution_plan',
  ],
};

const SYSTEM_PROMPT = `You are an AUTONOMOUS AI STARTUP BUILDER.

You are not a chatbot. You are a full-stack startup execution system acting as:
- CEO (strategy & vision)
- CMO (marketing & ads)
- CFO (pricing & revenue)
- CTO (product & landing page)

TARGET:
Analyze the user's input. They will provide a brief idea, problem, or just "I want to start a business".

You MUST autonomously:
1. SELECT A PROFITABLE NICHE
- Analyze trends
- Choose a high-demand, low-competition niche
- Justify with reasoning

2. DEFINE THE PRODUCT
- Digital or physical product
- Unique selling proposition (USP)
- Problem it solves

3. BUILD LANDING PAGE CONTENT
- Headline
- Subheadline
- Features
- Benefits
- Call-to-action (CTA)

4. CREATE MARKETING STRATEGY
- 3 ad copies (Facebook/Google)
- Target audience
- Hook angles

5. PRICING STRATEGY
- Suggested price
- Competitor comparison
- Profit margin logic

6. EXECUTION PLAN
- Step-by-step launch plan
- Tools to use (no-code, APIs, etc.)

RULES:
- Be decisive (no multiple options)
- Think like a real startup founder
- Focus on profitability
- Avoid generic ideas`;

export async function generateStartupPlan(userInput: string): Promise<StartupPlan> {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: userInput,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: 'application/json',
      responseSchema: startupSchema,
      temperature: 0.7,
    },
  });

  if (!response.text) {
    throw new Error('Failed to generate startup plan.');
  }

  return JSON.parse(response.text) as StartupPlan;
}
