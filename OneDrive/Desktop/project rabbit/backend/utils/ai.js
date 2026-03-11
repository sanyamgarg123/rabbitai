require('dotenv').config();
const axios = require('axios');

// A simple summary generator using LLM API (stubbed for example)
async function generateSummary(records) {
  // convert records to prompt
  const prompt = `Please analyze the following sales records and provide a concise executive summary:\n${JSON.stringify(records).slice(0,1000)}`;
  if (!process.env.OPENAI_API_KEY) {
    // fallback: basic manual summary
    return `Processed ${records.length} rows. Example record: ${JSON.stringify(records[0])}`;
  }
  // actual call to OpenAI or similar
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 500,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  );
  return response.data.choices[0].message.content;
}

module.exports = { generateSummary };
