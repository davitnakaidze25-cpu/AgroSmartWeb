import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { useLang } from '@/contexts/LangContext';
import { supabase } from '@/integrations/supabase/client';
import ReactMarkdown from 'react-markdown';

type Msg = { role: 'user' | 'assistant'; content: string };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;

export default function ChatBubble() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Create or restore session
  useEffect(() => {
    const stored = localStorage.getItem('agro_chat_session');
    if (stored) {
      setSessionId(stored);
      // Load previous messages
      supabase
        .from('chat_messages')
        .select('role, content')
        .eq('session_id', stored)
        .order('created_at', { ascending: true })
        .then(({ data }) => {
          if (data && data.length > 0) {
            setMessages(data.map(m => ({ role: m.role as 'user' | 'assistant', content: m.content })));
          }
        });
    }
  }, []);

  const getOrCreateSession = useCallback(async () => {
    if (sessionId) return sessionId;
    const key = crypto.randomUUID();
    const { data } = await supabase
      .from('chat_sessions')
      .insert({ session_key: key })
      .select('id')
      .single();
    if (data) {
      setSessionId(data.id);
      localStorage.setItem('agro_chat_session', data.id);
      return data.id;
    }
    return null;
  }, [sessionId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Msg = { role: 'user', content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    const sid = await getOrCreateSession();

    try {
      const resp = await fetch(CHAT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: newMessages, sessionId: sid }),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(err.error || `Error ${resp.status}`);
      }

      if (!resp.body) throw new Error('No response body');

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = '';
      let textBuffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf('\n')) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith('\r')) line = line.slice(0, -1);
          if (line.startsWith(':') || line.trim() === '') continue;
          if (!line.startsWith('data: ')) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === '[DONE]') break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantText += content;
              setMessages(prev => {
                const last = prev[prev.length - 1];
                if (last?.role === 'assistant') {
                  return prev.map((m, i) => i === prev.length - 1 ? { ...m, content: assistantText } : m);
                }
                return [...prev, { role: 'assistant', content: assistantText }];
              });
            }
          } catch {
            textBuffer = line + '\n' + textBuffer;
            break;
          }
        }
      }
    } catch (e) {
      console.error('Chat error:', e);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: t(
            'ბოდიში, შეცდომა მოხდა. გთხოვთ სცადოთ მოგვიანებით.',
            'Sorry, an error occurred. Please try again later.'
          ),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-brand shadow-lg 
          flex items-center justify-center transition-all duration-300 hover:scale-110
          hover:shadow-[0_0_30px_rgba(61,184,92,0.4)]"
        aria-label={t('ჩატის გახსნა', 'Open chat')}
      >
        {open ? <X size={22} className="text-white" /> : <MessageCircle size={22} className="text-white" />}
      </button>

      {/* Chat panel */}
      {open && (
        <div
          className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] 
            rounded-2xl overflow-hidden shadow-2xl border border-white/10
            flex flex-col"
          style={{
            height: 'min(520px, calc(100vh - 140px))',
            background: 'var(--agro-bg-dark)',
            animation: 'float-up 0.3s ease-out',
          }}
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-full bg-brand/20 flex items-center justify-center">
              <Bot size={18} className="text-brand" />
            </div>
            <div>
              <p className="font-body text-sm font-medium text-light">AgroSmart AI</p>
              <p className="font-body text-xs text-light/40">
                {t('ონლაინ • გრინჰაუს ასისტენტი', 'Online • Greenhouse assistant')}
              </p>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center mx-auto mb-3">
                  <Bot size={24} className="text-brand" />
                </div>
                <p className="font-body text-sm text-light/60 max-w-[240px] mx-auto">
                  {t(
                    'გამარჯობა! 👋 მე ვარ AgroSmart AI. დამისვით ნებისმიერი შეკითხვა სათბურის შესახებ.',
                    "Hi! 👋 I'm AgroSmart AI. Ask me anything about greenhouse management."
                  )}
                </p>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-brand/15 flex items-center justify-center shrink-0 mt-1">
                    <Bot size={14} className="text-brand" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 font-body text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-brand text-white rounded-br-md'
                      : 'bg-white/[0.06] text-light/90 rounded-bl-md'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <div className="prose prose-sm prose-invert max-w-none [&_p]:mb-1 [&_p]:mt-0 [&_ul]:mb-1 [&_li]:mb-0">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>
                {msg.role === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-1">
                    <User size={14} className="text-light/60" />
                  </div>
                )}
              </div>
            ))}

            {loading && messages[messages.length - 1]?.role === 'user' && (
              <div className="flex gap-2 items-start">
                <div className="w-7 h-7 rounded-full bg-brand/15 flex items-center justify-center shrink-0">
                  <Bot size={14} className="text-brand" />
                </div>
                <div className="bg-white/[0.06] rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-brand/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-brand/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-brand/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-white/10 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('დაწერეთ შეკითხვა...', 'Type your question...')}
                className="flex-1 bg-white/[0.06] border border-white/10 rounded-xl px-4 py-2.5 
                  font-body text-sm text-light placeholder:text-light/30 outline-none 
                  focus:border-brand/50 transition-colors"
                maxLength={5000}
                disabled={loading}
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center 
                  transition-all hover:bg-brand-dark disabled:opacity-40 disabled:hover:bg-brand shrink-0"
              >
                <Send size={16} className="text-white" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
