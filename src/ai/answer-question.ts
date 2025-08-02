// lib/gemini.ts

'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';
import { config } from 'dotenv';

config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export type AnswerQuestionInput = {
  question: string;
};

export type AnswerQuestionOutput = {
  answer: string;
};

export async function answerQuestion(
  input: AnswerQuestionInput
): Promise<AnswerQuestionOutput> {
  const prompt = `Answer the following question simply and concisely:\n\nQuestion: ${input.question}`;
  const result = await model.generateContent(prompt);
  const response = result.response.text();

  return { answer: response };
}
