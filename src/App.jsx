import { useState } from 'react'
import './App.css'

const DEFAULT_AGENTS = [
  { id: 1, name: 'Assistant', color: '#6366f1', description: 'General purpose helper' },
  { id: 2, name: 'Coder', color: '#22c55e', description: 'Programming & technical tasks' },
  { id: 3, name: 'Writer', color: '#f59e0b', description: 'Writing & editing' },
]

function App() {
  const [agents, setAgents] = useState(DEFAULT_AGENTS)
  const [activeAgent, setActiveAgent] = useState(agents[0])
  const [conversations, setConversations] = useState({})
  const [input, setInput] = useState('')

  const getMessages = (agentId) => conversations[agentId] || []

  const sendMessage = () => {
    if (!input.trim()) return

    const agentId = activeAgent.id
    const currentMessages = getMessages(agentId)
    const newMessages = [
      ...currentMessages,
      { role: 'user', text: input },
      { role: 'agent', text: `[${activeAgent.name}] This is a placeholder response. Connect an AI backend to get real responses!` },
    ]

    setConversations({ ...conversations, [agentId]: newMessages })
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const messages = getMessages(activeAgent.id)

  return (
    <div className="app">
      <aside className="sidebar">
        <h1 className="logo">T</h1>
        <nav className="agent-list">
          {agents.map((agent) => (
            <button
              key={agent.id}
              className={`agent-btn ${activeAgent.id === agent.id ? 'active' : ''}`}
              onClick={() => setActiveAgent(agent)}
            >
              <span className="agent-dot" style={{ background: agent.color }} />
              <div className="agent-info">
                <span className="agent-name">{agent.name}</span>
                <span className="agent-desc">{agent.description}</span>
              </div>
            </button>
          ))}
        </nav>
      </aside>

      <main className="chat-area">
        <header className="chat-header">
          <span className="agent-dot" style={{ background: activeAgent.color }} />
          <h2>{activeAgent.name}</h2>
          <span className="agent-desc">{activeAgent.description}</span>
        </header>

        <div className="messages">
          {messages.length === 0 && (
            <div className="empty-state">
              <p>Send a message to start a conversation with <strong>{activeAgent.name}</strong></p>
            </div>
          )}
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.role}`}>
              <div className="message-bubble">{msg.text}</div>
            </div>
          ))}
        </div>

        <div className="input-area">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${activeAgent.name}...`}
            rows={1}
          />
          <button className="send-btn" onClick={sendMessage} disabled={!input.trim()}>
            Send
          </button>
        </div>
      </main>
    </div>
  )
}

export default App
