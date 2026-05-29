import dotenv from 'dotenv';
import OpenAI from 'openai';
import path from 'path';

dotenv.config({ path: path.resolve('./apps/api/.env') });

const apiKey = process.env.SARVAM_API_KEY;
console.log('Using API key:', apiKey);

const sarvam = new OpenAI({
  apiKey: apiKey,
  baseURL: 'https://api.sarvam.ai/v1',
});

async function test() {
  try {
    const completion = await sarvam.chat.completions.create({
      model: 'sarvam-m',
      messages: [{ role: 'user', content: 'hello' }],
    });
    console.log('Success:', completion.choices[0].message);
  } catch (err) {
    console.error('Failed:', err.message || err);
  }
}

test();
