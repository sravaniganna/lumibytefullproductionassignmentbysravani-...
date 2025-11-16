import express from 'express';
import { createSession, listSessions, getSession } from '../store/sessions.js';
const router = express.Router();

router.post('/', (req,res)=>{
  const id = createSession();
  res.status(201).json({ id });
});
router.get('/', (req,res)=>{
  res.json(listSessions());
});
router.get('/:id', (req,res)=>{
  const s = getSession(req.params.id);
  if(!s) return res.status(404).json({error:'not found'});
  res.json(s);
});
export default router;
