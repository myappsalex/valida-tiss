// Exemplo para Vercel Serverless Function (api/videomanual-key.ts)
export default function handler(req: any, res: any) {
  const token = req.headers['x-app-internal-token'];
  if (!token || token !== process.env.VIDEOMANUAL_APP_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return res.status(200).json({
    geminiApiKey: process.env.GEMINI_API_KEY, // A mesma variável já usada no ValidaTISS
  });
}