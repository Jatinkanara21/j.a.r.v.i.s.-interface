import express, { Request, Response } from 'express';
import cors from 'cors';
import 'dotenv/config';
import { GoogleGenerativeAI } from '@google/genai';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error('GEMINI_API_KEY is not defined in the environment variables.');
}

const genAI = new GoogleGenAI({ apiKey: API_KEY });

app.get('/api/token', async (req: Request, res: Response) => {
  try {
    const expireTime = new Date(Date.now() + 30 * 60 * 1000).toISOString();
    const token = await genAI.authTokens.create({
      config: {
        uses: 1,
        expireTime: expireTime,
        newSessionExpireTime: new Date(Date.now() + (1 * 60 * 1000)),
        httpOptions: { apiVersion: 'v1alpha' },
      },
    });
    res.send({ token });
  } catch (error) {
    console.error("Error generating ephemeral token:", error);
    res.status(500).send({ error: 'Failed to generate ephemeral token' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
