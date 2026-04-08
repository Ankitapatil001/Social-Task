import { useState } from 'react'
import Layout from '../layouts/Layout'

export default function MessagesPage() {
  const [activeChat, setActiveChat] = useState(null)
  const [msgInput, setMsgInput] = useState('')

  const conversations = [
    { id: 1, name: 'Aniket', lastMsg: 'Hey, how are you?', isGroup: false },
    { id: 2, name: 'React Developers Group', lastMsg: 'Who is joining the meetup?', isGroup: true }
  ]

  const [chatHistory, setChatHistory] = useState([
    { id: 1, sender: 'them', text: 'Hey, how are you?' },
    { id: 2, sender: 'me', text: 'I am doing great, working on my project!' }
  ])

  const sendMessage = (e) => {
    e.preventDefault()
    if(!msgInput.trim()) return
    
    // TODO: Send via WebSocket or API
    setChatHistory([...chatHistory, { id: Date.now(), sender: 'me', text: msgInput }])
    setMsgInput('')
  }

  return (
    <Layout>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', height: 'calc(100vh - 140px)', background: '#fff', margin: '20px', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <div style={{ borderRight: '1px solid #ddd', overflowY: 'auto' }}>
          <h3 style={{ padding: '20px', margin: 0, borderBottom: '1px solid #ddd' }}>Conversations</h3>
          {conversations.map(c => (
            <div key={c.id} onClick={() => setActiveChat(c)} style={{ padding: '15px 20px', cursor: 'pointer', background: activeChat?.id === c.id ? '#f0f2f5' : '#fff', borderBottom: '1px solid #f0f0f0' }}>
              <strong>{c.isGroup ? '👥 ' : '👤 '}{c.name}</strong>
              <p style={{ margin: '5px 0 0', color: '#666', fontSize: '0.85rem' }}>{c.lastMsg}</p>
            </div>
          ))}
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {activeChat ? (
            <>
              <div style={{ padding: '20px', borderBottom: '1px solid #ddd', fontWeight: 'bold' }}>{activeChat.name}</div>
              <div style={{ flex: 1, padding: '20px', overflowY: 'auto', background: '#f8f9fa' }}>
                {chatHistory.map(msg => (
                  <div key={msg.id} style={{ display: 'flex', justifyContent: msg.sender === 'me' ? 'flex-end' : 'flex-start', marginBottom: '10px' }}>
                    <div style={{ background: msg.sender === 'me' ? '#0066cc' : '#e4e6eb', color: msg.sender === 'me' ? '#fff' : '#000', padding: '10px 15px', borderRadius: '20px', maxWidth: '70%' }}>{msg.text}</div>
                  </div>
                ))}
              </div>
              <form onSubmit={sendMessage} style={{ padding: '20px', display: 'flex', gap: '10px', borderTop: '1px solid #ddd' }}>
                <input type="text" value={msgInput} onChange={e => setMsgInput(e.target.value)} placeholder="Type a message..." style={{ flex: 1, padding: '10px', borderRadius: '20px', border: '1px solid #ccc' }} />
                <button type="submit" className="auth-button" style={{ width: '80px', borderRadius: '20px' }}>Send</button>
              </form>
            </>
          ) : (<div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>Select a conversation to start messaging</div>)}
        </div>
      </div>
    </Layout>
  )
}