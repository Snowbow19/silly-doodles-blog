'use client';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

const botReplies = [
  "That's a great doodle idea! Try sketching it with a thick marker first.",
  "Hmm, have you tried turning it upside down? Sometimes that helps!",
  "Bold choice! I'd add more squiggly lines though.",
  "That reminds me of a potato I once drew. Beautiful piece.",
  "Pro tip: the messier the sketch, the deeper the meaning.",
  "I asked my circuits and they said... yes. Definitely yes.",
  "Fun fact: every great artist started with stick figures.",
  "That's the kind of chaos we love here at Silly Doodles!",
  "Have you tried drawing it with your non-dominant hand? Pure art.",
  "I love the energy! But maybe add a smiley face?",
];

function getBotReply(): string {
  return botReplies[Math.floor(Math.random() * botReplies.length)];
}

interface ChatWidgetProps {
  title?: string;
  placeholder?: string;
  className?: string;
  height?: string;
}

export default function ChatWidget({
  title = 'Doodle Assistant',
  placeholder = 'Ask me anything...',
  className = '',
  height = 'h-40',
}: ChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, text: "Hello! How can I help you doodle today?", sender: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = { id: Date.now(), text: trimmed, sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: Date.now() + 1,
        text: getBotReply(),
        sender: 'bot',
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className={className}>
      {title && (
        <div className="flex items-center gap-2 mb-3">
          <span className="material-symbols-outlined text-xl">smart_toy</span>
          <h3 className="font-heading text-lg font-semibold text-primary">{title}</h3>
        </div>
      )}
      <div className={`bg-surface-container-lowest brutal-border rounded-md p-3 ${height} mb-2 overflow-y-auto flex flex-col gap-2`}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`text-sm font-body px-3 py-2 rounded-lg max-w-[85%] ${
              msg.sender === 'user'
                ? 'bg-secondary text-on-secondary self-end'
                : 'bg-surface-container-low text-on-surface self-start italic'
            }`}
          >
            {msg.text}
          </div>
        ))}
        {isTyping && (
          <div className="text-sm font-body text-on-surface-variant italic self-start animate-pulse-subtle">
            thinking...
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div className="flex gap-2">
        <input
          className="flex-1 bg-surface-container-lowest brutal-border rounded-md px-3 py-2 focus:border-[3px] focus:outline-none font-body text-sm"
          placeholder={placeholder}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="bg-primary text-white brutal-border rounded-md px-3 py-2 hover:bg-secondary transition-colors"
          onClick={sendMessage}
        >
          <span className="material-symbols-outlined text-sm">send</span>
        </button>
      </div>
    </div>
  );
}
