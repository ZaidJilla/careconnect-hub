import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { sendIntakeMessage } from '../lib/claude.js';
import Navbar from '../components/Navbar';

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4 text-[#0EA5E9]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

function AiBubble({ content }) {
  return (
    <div className="flex justify-start items-start gap-2">
      <div className="w-7 h-7 rounded-full bg-[#0EA5E9] flex items-center justify-center shrink-0 mt-0.5 text-white text-xs font-bold">
        AI
      </div>
      <div className="max-w-[78%] bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap text-[#0F172A] shadow-sm">
        {content}
      </div>
    </div>
  );
}

function UserBubble({ content }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[78%] bg-[#0EA5E9] text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap">
        {content}
      </div>
    </div>
  );
}

export default function AIChat() {
  const { requests, setIntakeSummary } = useApp();
  const navigate = useNavigate();
  const latestRequest = requests[requests.length - 1];

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [intakeComplete, setIntakeComplete] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);
  const kickedOff = useRef(false);

  // Seed the conversation on mount with the patient's request
  useEffect(() => {
    if (!latestRequest || kickedOff.current) return;
    kickedOff.current = true;
    const seed =
      `I need ${latestRequest.serviceType} care. ` +
      `${latestRequest.description} ` +
      `Urgency: ${latestRequest.urgency}. ` +
      `Preferred time: ${latestRequest.preferredTime}.`;
    const seedMsg = { role: 'user', content: seed };
    setMessages([seedMsg]);
    callClaude([seedMsg]);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  function detectSummary(text) {
    if (text.includes('Service Type:') && text.includes('Your intake is complete')) {
      const idx = text.indexOf('Service Type:');
      setIntakeSummary(text.slice(idx));
      setIntakeComplete(true);
    }
  }

  async function callClaude(history) {
    setLoading(true);
    setError(null);
    try {
      const reply = await sendIntakeMessage(history);
      const aiMsg = { role: 'assistant', content: reply };
      setMessages((prev) => [...prev, aiMsg]);
      detectSummary(reply);
    } catch {
      setError('Could not reach CareConnect AI. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSend() {
    if (!input.trim() || loading || intakeComplete) return;
    const userMsg = { role: 'user', content: input.trim() };
    const updated = [...messages, userMsg];
    setInput('');
    setMessages(updated);
    await callClaude(updated);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  if (!latestRequest) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <p className="text-gray-500 mb-4">No active request found.</p>
          <button
            onClick={() => navigate('/patient/request')}
            className="text-[#0EA5E9] underline text-sm hover:text-sky-600"
          >
            Submit a request first
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full px-4 py-6 min-h-0">
        {/* Header */}
        <div className="mb-4 shrink-0">
          <h1 className="text-xl font-bold text-[#0F172A]">AI Intake</h1>
          <p className="text-sm text-gray-500">
            Answer a few questions so we can match you with the right provider.
          </p>
        </div>

        {/* Chat window */}
        <div className="flex-1 overflow-y-auto space-y-3 pb-4 min-h-0">
          {messages.map((msg, i) =>
            msg.role === 'assistant'
              ? <AiBubble key={i} content={msg.content} />
              : <UserBubble key={i} content={msg.content} />
          )}

          {loading && (
            <div className="flex justify-start items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#0EA5E9] flex items-center justify-center shrink-0 text-white text-xs font-bold">
                AI
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-400 flex items-center gap-2 shadow-sm">
                <Spinner />
                CareConnect AI is thinking...
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 text-center">
              {error}
              <button
                onClick={() => callClaude(messages)}
                className="ml-2 underline hover:no-underline"
              >
                Retry
              </button>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Find Providers button — shown when intake is complete */}
        {intakeComplete && (
          <div className="shrink-0 pt-3 border-t border-gray-200">
            <button
              onClick={() => navigate('/patient/match')}
              className="w-full bg-[#0EA5E9] text-white py-3 rounded-xl font-semibold hover:bg-sky-600 transition-colors"
            >
              Find Providers →
            </button>
          </div>
        )}

        {/* Input area */}
        {!intakeComplete && (
          <div className="shrink-0 flex gap-2 items-end pt-3 border-t border-gray-200">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your response… (Enter to send)"
              rows={2}
              disabled={loading}
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#0F172A] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent resize-none disabled:opacity-50"
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="bg-[#0EA5E9] text-white rounded-xl px-5 py-3 font-semibold text-sm hover:bg-sky-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
