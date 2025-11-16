import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

function LeftPanel({ sessions, onNew, onSelect }) {
  return (
    <aside className="w-72 bg-white p-4 rounded shadow h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Chats</h2>
        <button onClick={onNew} className="px-3 py-1 bg-blue-600 text-white rounded">New</button>
      </div>
      <ul>
        {sessions.map(s=>(
          <li key={s.id} onClick={()=>onSelect(s.id)} className="py-2 cursor-pointer hover:bg-gray-50 rounded px-2">{s.title}</li>
        ))}
      </ul>
    </aside>
  )
}

function ChatArea({ session, onAsk }) {
  const [q, setQ] = useState('')
  return (
    <div className="flex-1 ml-6">
      <div className="bg-white p-4 rounded shadow min-h-[400px]">
        <h3 className="font-semibold mb-3">{session?.title || 'No session selected'}</h3>
        <div>
          {session?.messages?.map(m=>(
            <div key={m.id} className="mb-3">
              <div className="font-medium">{m.role === 'assistant' ? 'Assistant' : 'You'} <span className="text-xs text-gray-500 ml-2">{new Date(m.at).toLocaleString()}</span></div>
              {m.role === 'assistant' ? (
                <div className="mt-1">
                  <div>{m.answer.text}</div>
                  {m.answer.table && (
                    <table className="mt-2 w-full table-auto border-collapse">
                      <thead>
                        <tr>{m.answer.table.headers.map(h=> <th key={h} className="border p-1 text-left">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {m.answer.table.rows.map((r,ri)=> <tr key={ri}>{r.map((c,ci)=><td key={ci} className="border p-1">{c}</td>)}</tr>)}
                      </tbody>
                    </table>
                  )}
                </div>
              ) : (
                <div>{m.question}</div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex">
        <input value={q} onChange={e=>setQ(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Ask something..." />
        <button onClick={()=>{ if(q.trim()) { onAsk(q); setQ(''); } }} className="ml-3 px-4 py-2 bg-green-600 text-white rounded">Send</button>
      </div>
    </div>
  )
}

export default function App(){
  const [sessions, setSessions] = useState([])
  const [current, setCurrent] = useState(null)

  useEffect(()=>{ fetchSessions() }, [])

  async function fetchSessions(){
    try{
      const res = await axios.get(`${API}/sessions`)
      setSessions(res.data)
    }catch(err){ setSessions([]) }
  }

  async function newSession(){
    const res = await axios.post(`${API}/sessions`)
    const id = res.data.id
    const s = { id, title: `Session ${sessions.length+1}`, messages: [] }
    setSessions(prev=>[s, ...prev])
    setCurrent(id)
  }

  async function selectSession(id){
    try{
      const res = await axios.get(`${API}/sessions/${id}`)
      const session = res.data
      setSessions(prev => prev.map(p=> p.id===id ? session : p))
      setCurrent(id)
    }catch(err){}
  }

  async function ask(q){
    const sessionId = current || (await (await axios.post(`${API}/sessions`)).data.id)
    try{
      await axios.post(`${API}/ask`, { sessionId, question: q })
      const res = await axios.get(`${API}/sessions/${sessionId}`)
      setSessions(prev=> prev.map(p=> p.id===sessionId ? res.data : p))
      setCurrent(sessionId)
    }catch(err){ console.error(err) }
  }

  const currentSession = sessions.find(s=>s.id===current)

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex">
        <LeftPanel sessions={sessions} onNew={newSession} onSelect={selectSession} />
        <ChatArea session={currentSession} onAsk={ask} />
      </div>
    </div>
  )
}
