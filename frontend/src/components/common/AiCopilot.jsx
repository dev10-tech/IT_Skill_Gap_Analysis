import { useState, useRef, useEffect } from 'react';
import api from '../../config/api';

const INITIAL_MESSAGE = {
  sender: 'ai',
  text: `👋 **Hello! I'm your AI Skill Intelligence Copilot.**
  
I have analyzed **10,000 IT Job Postings** and our **N=202 Student Survey**. Ask me anything about:
- In-demand IT skills & category rankings
- Industry vs Student skill gaps
- High-affinity tech stack combinations (FP-Growth Lift)
- Personalized career learning roadmaps for freshers`,
  suggestions: [
    '🏆 Top in-demand skills',
    '⚖️ What is the biggest skill gap?',
    '🔗 What should I pair with Python?',
    '🎓 Fresher learning roadmap',
  ],
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

export default function AiCopilot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages]);

  const handleSend = async (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query || isTyping) return;

    const userMsg = {
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await api.post('/api/copilot/chat', { message: query });
      if (res && res.reply) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: res.reply,
            suggestions: res.suggestions || [],
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } else {
        throw new Error('Empty response');
      }
    } catch {
      // Graceful intelligent client-side fallback
      const fallbackReply = generateFallbackReply(query);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: fallbackReply.reply,
          suggestions: fallbackReply.suggestions,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  // Helper to format basic markdown-style text safely
  const renderFormattedText = (text) => {
    return text.split('\n').map((line, idx) => {
      // Headers
      if (line.startsWith('### ')) {
        return (
          <div key={idx} style={{ fontWeight: 800, fontSize: '13.5px', color: '#1E293B', marginTop: idx > 0 ? 8 : 0, marginBottom: 4 }}>
            {line.replace('### ', '')}
          </div>
        );
      }
      if (line.startsWith('#### ')) {
        return (
          <div key={idx} style={{ fontWeight: 700, fontSize: '12.5px', color: '#334155', marginTop: 6, marginBottom: 2 }}>
            {line.replace('#### ', '')}
          </div>
        );
      }
      // List items
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return (
          <div key={idx} style={{ paddingLeft: 12, position: 'relative', margin: '3px 0', fontSize: '12.5px', lineHeight: '1.5' }}>
            <span style={{ position: 'absolute', left: 0, color: 'var(--color-primary)' }}>•</span>
            <span dangerouslySetInnerHTML={{ __html: formatInline(line.substring(2)) }} />
          </div>
        );
      }
      // Numbered lists
      if (/^\d+\.\s/.test(line)) {
        return (
          <div key={idx} style={{ paddingLeft: 14, position: 'relative', margin: '3px 0', fontSize: '12.5px', lineHeight: '1.5' }}>
            <span dangerouslySetInnerHTML={{ __html: formatInline(line) }} />
          </div>
        );
      }
      // Empty lines
      if (!line.trim()) {
        return <div key={idx} style={{ height: 6 }} />;
      }
      // Paragraphs
      return (
        <div key={idx} style={{ margin: '3px 0', fontSize: '12.5px', lineHeight: '1.5' }} dangerouslySetInnerHTML={{ __html: formatInline(line) }} />
      );
    });
  };

  const formatInline = (str) => {
    return str
      .replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--color-text);">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code style="background:rgba(37,99,235,0.08);color:#2563EB;padding:1px 5px;border-radius:4px;font-size:11.5px;font-weight:600;">$1</code>')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" style="color:#2563EB;text-decoration:underline;font-weight:600;">$1</a>');
  };

  return (
    <>
      {/* ─── Floating Action Button Trigger ─── */}
      <div
        style={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
        }}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle AI Skill Copilot"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 18px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #0F766E 100%)',
            color: '#FFFFFF',
            border: '2px solid rgba(255,255,255,0.4)',
            boxShadow: '0 8px 24px rgba(37, 99, 235, 0.4), 0 2px 8px rgba(0,0,0,0.1)',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: 13.5,
            letterSpacing: '0.01em',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            backdropFilter: 'blur(8px)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'none')}
        >
          <span style={{ fontSize: 18, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}>✨</span>
          <span>AI Copilot</span>
          {hasUnread && (
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                background: '#22C55E',
                boxShadow: '0 0 8px #22C55E',
              }}
            />
          )}
        </button>
      </div>

      {/* ─── Chat Floating Window ─── */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="AI Skill Copilot Window"
          style={{
            position: 'fixed',
            bottom: 72,
            right: 12,
            width: 'min(420px, calc(100vw - 24px))',
            height: 'min(580px, calc(100dvh - 96px))',
            background: 'var(--color-surface, #FFFFFF)',
            borderRadius: '18px',
            border: '1px solid rgba(226, 232, 240, 0.9)',
            boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.25), 0 0 1px 1px rgba(0,0,0,0.05)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 10000,
            overflow: 'hidden',
            animation: 'fadeInUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '14px 18px',
              background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #2563EB 0%, #0F766E 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 16,
                  boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                }}
              >
                ✨
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: '0.01em' }}>AI Skill Copilot</div>
                <div style={{ fontSize: 11, color: '#94A3B8' }}>Trained on 10k Jobs & Survey Mart</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                onClick={clearChat}
                title="Clear conversation"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#94A3B8',
                  fontSize: 13,
                  cursor: 'pointer',
                  padding: '4px 8px',
                  borderRadius: 6,
                }}
              >
                🧹
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close Copilot"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: 15,
                  cursor: 'pointer',
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Quick Filter Pill Banner */}
          <div
            style={{
              padding: '8px 12px',
              background: 'var(--color-bg, #F8FAFC)',
              borderBottom: '1px solid var(--color-border, #E2E8F0)',
              display: 'flex',
              gap: 6,
              overflowX: 'auto',
              whiteSpace: 'nowrap',
            }}
          >
            {[
              { label: '🏆 Top Skills', q: 'Top in-demand skills' },
              { label: '⚖️ Skill Gaps', q: 'What is the biggest skill gap?' },
              { label: '🔗 Tech Stacks', q: 'What should I pair with Python?' },
              { label: '🎓 Roadmap', q: 'Fresher learning roadmap' },
            ].map((chip) => (
              <button
                key={chip.label}
                onClick={() => handleSend(chip.q)}
                style={{
                  padding: '4px 10px',
                  fontSize: 11,
                  fontWeight: 600,
                  borderRadius: 999,
                  border: '1px solid var(--color-border, #CBD5E1)',
                  background: '#FFFFFF',
                  color: 'var(--color-text, #334155)',
                  cursor: 'pointer',
                  flexShrink: 0,
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#EFF6FF')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '#FFFFFF')}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Messages Body */}
          <div
            style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              background: 'var(--color-surface, #FFFFFF)',
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: m.sender === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '88%',
                    padding: '12px 14px',
                    borderRadius: m.sender === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    background:
                      m.sender === 'user'
                        ? 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)'
                        : 'var(--color-bg, #F8FAFC)',
                    color: m.sender === 'user' ? '#FFFFFF' : 'var(--color-text, #0F172A)',
                    border: m.sender === 'user' ? 'none' : '1px solid var(--color-border, #E2E8F0)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.03)',
                  }}
                >
                  {m.sender === 'user' ? (
                    <div style={{ fontSize: 13, lineHeight: 1.4 }}>{m.text}</div>
                  ) : (
                    renderFormattedText(m.text)
                  )}

                  <div
                    style={{
                      fontSize: 10,
                      marginTop: 4,
                      textAlign: 'right',
                      opacity: 0.7,
                      color: m.sender === 'user' ? '#E2E8F0' : 'var(--color-text-muted, #64748B)',
                    }}
                  >
                    {m.timestamp}
                  </div>
                </div>

                {/* Optional Suggestion Chips below AI Message */}
                {m.suggestions && m.suggestions.length > 0 && idx === messages.length - 1 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8, maxWidth: '92%' }}>
                    {m.suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleSend(s)}
                        style={{
                          fontSize: 11,
                          padding: '3px 9px',
                          borderRadius: 999,
                          border: '1px solid #BFDBFE',
                          background: '#EFF6FF',
                          color: '#1D4ED8',
                          cursor: 'pointer',
                          fontWeight: 500,
                        }}
                      >
                        {s} →
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', background: '#F8FAFC', borderRadius: 12, width: 'fit-content', border: '1px solid #E2E8F0' }}>
                <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>AI analyzing skills data mart...</span>
                <span className="dot-typing" style={{ display: 'inline-flex', gap: 3 }}>
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#2563EB' }} />
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#2563EB' }} />
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#2563EB' }} />
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div
            style={{
              padding: '12px 14px',
              borderTop: '1px solid var(--color-border, #E2E8F0)',
              background: 'var(--color-surface, #FFFFFF)',
              display: 'flex',
              gap: 8,
              alignItems: 'center',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about skills, gaps, roadmaps..."
              style={{
                flex: 1,
                padding: '9px 12px',
                borderRadius: '10px',
                border: '1px solid var(--color-border, #CBD5E1)',
                background: 'var(--color-bg, #F8FAFC)',
                color: 'var(--color-text, #0F172A)',
                fontSize: 13,
                outline: 'none',
              }}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              style={{
                padding: '9px 14px',
                borderRadius: '10px',
                border: 'none',
                background: input.trim() && !isTyping ? '#2563EB' : '#94A3B8',
                color: '#FFFFFF',
                fontWeight: 600,
                fontSize: 13,
                cursor: input.trim() && !isTyping ? 'pointer' : 'default',
                transition: 'background 0.15s ease',
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// Fallback logic for offline mode
function generateFallbackReply(query) {
  const q = query.toLowerCase();

  if (q.includes('python') || q.includes('sql') || q.includes('java')) {
    return {
      reply: `### 📊 Core Skills Insight\n- **SQL (23.6%) & Python (19.8%)** lead overall industry job posting demand.\n- In student survey ($N=202$), Python proficiency is **58.0%** and SQL is **60.0%**.\n- High-affinity companion: Pair Python with **SQL + Docker + Cloud** to unlock backend roles.`,
      suggestions: ['Tell me about Docker', 'Fresher learning roadmap', 'Top in-demand skills'],
    };
  }

  if (q.includes('docker') || q.includes('kubernetes') || q.includes('cloud')) {
    return {
      reply: `### ☁️ Infrastructure & DevOps Gap\n- **Kubernetes → Docker** exhibits a Lift of **19.66x** (Confidence = **70.2%**).\n- While 48.5% of students report cloud interest, only ~26% possess containerization experience.\n- Recommended: Deploy a containerized Docker app on AWS or Render for your portfolio.`,
      suggestions: ['Top in-demand skills', 'Fresher learning roadmap'],
    };
  }

  return {
    reply: `### 🎯 Research Guidance\nOur platform evaluates **10,000 IT Job Postings** and **202 Surveyed Students**.\n- **Top Skills:** SQL (23.6%), Python (19.8%), Statistics (14.1%), ML (13.3%).\n- **Curriculum Gap:** 75.5% cite theory-only college education.\n- **Fresher Hurdle:** 39% face prior experience requirements.`,
    suggestions: ['Top in-demand skills', 'What is the biggest skill gap?', 'Fresher learning roadmap'],
  };
}
