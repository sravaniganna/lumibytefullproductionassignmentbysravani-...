import express from 'express';
import cors from 'cors';
import sessionsRouter from './routes/sessions.js';
import apiRouter from './routes/api.js';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/sessions', sessionsRouter);
app.use('/api', apiRouter);

// health
app.get('/health', (req,res)=>res.json({status:'ok'}));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>console.log(`Backend listening on ${PORT}`));
