import express from 'express';
import { addMessage, getSession } from '../store/sessions.js';
const router = express.Router();

router.post('/ask', (req,res)=>{
  const { sessionId, question } = req.body;
  if(!sessionId || !question) return res.status(400).json({error:'sessionId and question required'});
  const answer = {
    text: `Mocked production answer for: ${question}`,
    table: {
      headers: ['Metric','Value','Remark'],
      rows: [
        ['Queries processed','1200','sample'],
        ['Avg latency (ms)','45','sample'],
        ['Confidence','0.82','sample']
      ]
    },
    meta: { generatedAt: new Date().toISOString() }
  };
  const updated = addMessage(sessionId, { role:'assistant', question, answer });
  if(!updated) return res.status(404).json({error:'session not found'});
  res.json(answer);
});
export default router;
