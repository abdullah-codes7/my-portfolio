import { useState, useEffect, useRef, memo } from 'react'
import { X, Send, Sparkles } from 'lucide-react'
import './AIAssistantChat.css'

const AIAssistantChat = memo(function AIAssistantChat({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: "Hi! Ask me about Abdullah's engineering work, blog articles, tech stack, or how to get in touch.",
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen, isTyping])

  const handleSend = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = input.trim()
    setMessages((prev) => [...prev, { role: 'user', text: userMessage }])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const lowerInput = userMessage.toLowerCase()

      const intents = [
        {
          keywords: ['blog', 'article', 'write', 'writing', 'post', 'content', 'aeo', 'geo'],
          response:
            'Abdullah writes technical articles on 60fps scroll motion, Artificial Engine Optimization (AEO), fintech UI craft, and Web3 architecture. Visit /blog to read them!',
        },
        {
          keywords: ['skill', 'tech', 'stack', 'language', 'framework', 'react', 'next', 'node', 'code'],
          response:
            'Abdullah specializes in React, Next.js, TypeScript, Node.js, PostgreSQL, Solidity, and high-performance GSAP motion systems.',
        },
        {
          keywords: ['project', 'work', 'portfolio', 'built', 'experience', 'made'],
          response:
            'Recent projects include WHITE Fintech (gowhite.xyz), Maria Islam Portfolio, Lucent AI, and the open-source AEO FLOW toolkit. Browse them under /projects.',
        },
        {
          keywords: ['contact', 'hire', 'email', 'reach', 'talk', 'message', 'freelance', 'job'],
          response:
            'You can message Abdullah directly on the /contact page or email contact@imabdullah.xyz. He replies within 24 hours.',
        },
        {
          keywords: ['github', 'twitter', 'social', 'x'],
          response:
            'Find Abdullah on GitHub (@abdullah-codes7) and X (@abdullah_codes7).',
        },
        {
          keywords: ['where', 'location', 'from', 'country', 'city', 'timezone'],
          response: 'Abdullah is based in Pakistan (PKT / UTC+5) and works with teams worldwide.',
        },
        {
          keywords: ['resume', 'cv', 'download'],
          response: 'You can view or print Abdullah’s full resume at /resume.',
        },
        {
          keywords: ['hello', 'hi', 'hey', 'greetings', 'sup', 'yo'],
          response: "Hello! How can I help you explore Abdullah's work or writing today?",
        },
      ]

      let response =
        "I'm a lightweight assistant for Abdullah's portfolio. Check /blog for technical articles, /projects for builds, or send a note on /contact!"

      for (const intent of intents) {
        if (intent.keywords.some((kw) => lowerInput.includes(kw))) {
          response = intent.response
          break
        }
      }

      setMessages((prev) => [...prev, { role: 'ai', text: response }])
      setIsTyping(false)
    }, 650)
  }

  if (!isOpen) return null

  return (
    <div className="ai-chat-window" role="dialog" aria-label="Portfolio AI Assistant">
      <div className="ai-chat-header">
        <div className="ai-chat-header-info">
          <span className="ai-chat-badge" aria-hidden="true">
            <Sparkles size={14} />
          </span>
          <div className="ai-chat-title">
            <h4>Portfolio Assistant</h4>
            <span className="ai-chat-status">
              <span className="status-dot" /> Online
            </span>
          </div>
        </div>
        <button type="button" onClick={onClose} className="ai-chat-close-btn" aria-label="Close Chat">
          <X size={16} />
        </button>
      </div>

      <div className="ai-chat-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`ai-message-row ${msg.role}`}>
            <div className={`ai-message-bubble ${msg.role}`}>{msg.text}</div>
          </div>
        ))}
        {isTyping && (
          <div className="ai-message-row ai">
            <div className="ai-message-bubble ai typing">
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="ai-chat-input-area" onSubmit={handleSend}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about projects, blog, stack..."
          className="ai-chat-input"
        />
        <button type="submit" className="ai-chat-send-btn" disabled={!input.trim()} aria-label="Send">
          <Send size={14} />
        </button>
      </form>
    </div>
  )
})

export default AIAssistantChat
