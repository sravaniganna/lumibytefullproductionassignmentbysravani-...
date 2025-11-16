import { v4 as uuidv4 } from 'uuid';
const SESSIONS = {};

export function createSession(){
  const id = uuidv4();
  SESSIONS[id] = { id, title:`Session ${Object.keys(SESSIONS).length+1}`, messages: [] };
  return id;
}
export function listSessions(){
  return Object.values(SESSIONS).map(s=>({ id:s.id, title:s.title, lastUpdated: s.messages[s.messages.length-1]?.at || null }));
}
export function getSession(id){
  return SESSIONS[id] || null;
}
export function addMessage(sessionId, message){
  const s = SESSIONS[sessionId];
  if(!s) return null;
  const entry = { id: uuidv4(), ...message, at: new Date().toISOString() };
  s.messages.push(entry);
  return s;
}
