import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { validateAnalyzeRequest } from './validators.js';
import { analyzeWithGemini } from './geminiService.js';

const app = express();
const PORT = process.env.PORT || 3001;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: ALLOWED_ORIGIN }));
app.use(express.json({ limit: '50kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    ai_configured: Boolean(process.env.GEMINI_API_KEY),
    model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
  });
});

app.post('/api/analyze', async (req, res) => {
  const validation = validateAnalyzeRequest(req.body);
  if (!validation.valid) {
    return res.status(400).json({
      error: validation.error,
      code: 'VALIDATION_ERROR',
    });
  }

  try {
    const result = await analyzeWithGemini(validation.data);
    return res.status(200).json(result);
  } catch (err) {
    console.error(`[PAUSECHECK] /api/analyze failed (${err.code || 'INTERNAL_ERROR'})`);
    return res.status(err.statusCode || 500).json({
      error: err.message || 'An unexpected error occurred during analysis.',
      code: err.code || 'INTERNAL_ERROR',
    });
  }
});

app.use((err, _req, res, next) => {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      error: 'Submitted content is too large. Please shorten your input and try again.',
      code: 'PAYLOAD_TOO_LARGE',
    });
  }
  return next(err);
});

app.listen(PORT, () => {
  console.log(`PAUSECHECK API server running on http://localhost:${PORT}`);
});