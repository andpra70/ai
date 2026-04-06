import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { OpenAI } from 'openai';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const serverToken = process.env.SERVER_API_TOKEN;
const openaiKey = process.env.OPENAI_API_KEY;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, 'dist');

if (!serverToken || !openaiKey) {
  console.error('Missing required environment variables: SERVER_API_TOKEN and OPENAI_API_KEY');
  process.exit(1);
}

const client = new OpenAI({ apiKey: openaiKey });

app.use(cors());
app.use(express.json());
app.use(express.static(distPath));

app.post('/api/chat', async (req, res) => {
  const authHeader = req.headers.authorization || req.headers['x-api-key'];
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;

  if (!token || token !== serverToken) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { messages } = req.body;
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages is required and must be an array' });
  }

  try {
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 500,
      temperature: 0.8
    });

    const reply = completion.choices?.[0]?.message?.content || '';
    res.json({ reply });
  } catch (error) {
    const status = error?.status || 500;
    const message =
      error?.error?.message ||
      error?.message ||
      'Unable to get response from ChatGPT';

    console.error('OpenAI request failed', {
      status,
      requestId: error?.request_id,
      code: error?.code,
      type: error?.type,
      message
    });

    res.status(status).json({
      error: message,
      code: error?.code || null,
      type: error?.type || null,
      requestId: error?.request_id || null
    });
  }
});

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return next();
  }

  res.sendFile(path.join(distPath, 'index.html'), error => {
    if (error) {
      next(error);
    }
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
