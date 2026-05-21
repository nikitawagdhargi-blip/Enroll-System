import React, { useState } from 'react'
import api from '../services/api'

export default function Chatbot(){
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [messages, setMessages] = useState([])

  const send = async () => {
    if (!text) return
    setMessages(m=>[...m, { from: 'user', text }])
    setText('')
    // placeholder: calls server AI endpoint
    try{
      const res = await api.post('/ai/chat', { prompt: text })
      setMessages(m=>[...m, { from: 'bot', text: res.data.answer }])
    }catch(e){
      setMessages(m=>[...m, { from: 'bot', text: 'Sorry, AI service unavailable.' }])
    }
  }

  return (
    <div className="fixed bottom-6 right-6">
      <div className="bg-indigo-600 text-white p-3 rounded-full cursor-pointer" onClick={()=>setOpen(!open)}>Chat</div>
      {open && (
        <div className="mt-2 w-80 bg-white rounded shadow p-3">
          <div className="h-48 overflow-auto mb-2">
            {messages.map((m,i)=>(<div key={i} className={m.from==='user'? 'text-right':'text-left'}>{m.text}</div>))}
          </div>
          <div className="flex gap-2">
            <input value={text} onChange={e=>setText(e.target.value)} className="flex-1 p-2 border rounded" />
            <button onClick={send} className="bg-indigo-600 text-white px-3 rounded">Send</button>
          </div>
        </div>
      )}
    </div>
  )
}
