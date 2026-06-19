import React, { useState, useRef, useEffect } from 'react';
import { Send, User, MessageCircle, ArrowRight, HelpCircle, UserCheck } from 'lucide-react';
import { SupportMessage } from '../types';
import { FAQS } from '../data';

export default function LiveChat() {
  const [messages, setMessages] = useState<SupportMessage[]>([
    {
      id: 'msg-init-1',
      sender: 'bot',
      text: 'Namaste! Welcome to Blue Tokai Coffee support. I\'m Arjun, your virtual Barista Expert. ☕',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    },
    {
      id: 'msg-init-2',
      sender: 'bot',
      text: 'How can I assist you today? Ask me about: Sourcing Freshness, Grind Options, Subscriptions, Shipping times, or SCA Scores!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: SupportMessage = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    const normalizedInput = inputText.toLowerCase();
    setInputText('');

    // Simulate barista typing delay
    setTimeout(() => {
      let botResponseText = '';

      if (normalizedInput.includes('hello') || normalizedInput.includes('hey') || normalizedInput.includes('hi')) {
        botResponseText = 'Hey there! Hope you are having a wonderful, highly caffeinated day. What brewing topics can we dive into?';
      } else if (normalizedInput.includes('fresh') || normalizedInput.includes('roast') || normalizedInput.includes('date')) {
        botResponseText = 'All of our coffees are roasted fresh to order. We print the exact roasting date on each bag! Most orders leave our roastery centers within 24–48 hours of being roasted.';
      } else if (normalizedInput.includes('grind') || normalizedInput.includes('size') || normalizedInput.includes('coarse') || normalizedInput.includes('fine')) {
        botResponseText = 'Selecting the right grind is crucial! We grind fine for espresso, medium-fine for AeroPress/Moka Pot, medium for Pour Overs (V60), and coarse for French Press or Cold Brew steeps. Let me know which device you have, and I will recommend the absolute sweet spot!';
      } else if (normalizedInput.includes('ship') || normalizedInput.includes('deliver') || normalizedInput.includes('track') || normalizedInput.includes('transport')) {
        botResponseText = 'We ship across India! Delivery to metros like Delhi NCR, Mumbai, and Bengaluru usually takes 1–3 business days. For other states, it takes 3–5 working days. You will get a real-time tracking link via SMS/email upon roasting dispatch.';
      } else if (normalizedInput.includes('subs') || normalizedInput.includes('subscribe') || normalizedInput.includes('member')) {
        botResponseText = 'Our customized subscriptions are extremely flexible. You save up to 15% automatically, get free shipping across India, and can skip, adjust bag count, or cancel the plan with zero penalty fee anytime right inside your profile desk!';
      } else if (normalizedInput.includes('sca') || normalizedInput.includes('speci') || normalizedInput.includes('score') || normalizedInput.includes('quality')) {
        botResponseText = 'Specialty coffee refers to arabica or robusta beans graded above 80 points on a strict scale by certified Q Graders. Our Indian single-origin estate beans are premium, grading between 83 and 87 points for brilliant sensory notes!';
      } else if (normalizedInput.includes('recommend') || normalizedInput.includes('best') || normalizedInput.includes('popular')) {
        botResponseText = 'Our absolute bestselling coffee is Attikan Estate (Medium-Dark, notes of dark chocolate, almond, figs). If you want something brighter and more floral for black filter coffee, explore Seethargundu Organic!';
      } else {
        botResponseText = 'Great question! We sour directly from Indian estate gardens (Attikan, Baarbara, MS Estate) to maintain absolute ethical pricing. For this specific inquiry, our coffee roasting curators are looking into it. Let me know if there\'s anything else!';
      }

      const botMsg: SupportMessage = {
        id: `msg-${Date.now()}-bot`,
        sender: 'bot',
        text: botResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  const handlePredefinedQuestion = (q: string) => {
    setInputText(q);
  };

  return (
    <div className="space-y-8" id="live-support-workspace">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* FAQs list list */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-stone-200 p-6 space-y-6">
          <div className="space-y-1">
            <HelpCircle className="h-5 w-5 text-amber-500 mb-1" />
            <h3 className="font-sans font-bold text-stone-900 text-sm">
              Quick Barista FAQs
            </h3>
            <p className="text-[11px] text-stone-500 font-sans">
              Click any question below to automatically pitch it into our live chat assistant:
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                onClick={() => handlePredefinedQuestion(faq.q)}
                className="group border border-stone-150 p-3.5 rounded-lg hover:border-amber-400/60 bg-[#fcfbf7]/40 cursor-pointer transition-all"
              >
                <h4 className="text-[11px] font-bold text-[#0c2340] group-hover:text-amber-600 flex items-center justify-between font-sans">
                  <span>{faq.q}</span>
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity ml-1 shrink-0" />
                </h4>
                <p className="text-[10px] text-stone-500 font-sans leading-relaxed mt-1">{faq.a.substring(0, 100)}...</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Active Chat Console */}
        <div className="lg:col-span-8 bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm flex flex-col h-[520px]">
          {/* Console Header */}
          <div className="bg-[#0c2340] text-[#fcfbf7] px-5 py-4 flex items-center justify-between border-b border-blue-950">
            <div className="flex items-center space-x-3">
              <div className="relative h-10 w-10 bg-amber-400 text-slate-900 rounded-full flex items-center justify-center font-bold shadow-md">
                <span>BT</span>
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-400 rounded-full border-2 border-[#0c2340]" />
              </div>
              <div>
                <h4 className="font-sans text-xs font-bold text-[#fcfbf7] leading-none">Arjun | Tech Barista</h4>
                <span className="font-sans text-[10px] text-emerald-400 mt-1 block">Online • Expert Sourcing Counsel</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-slate-900/40 text-stone-300 text-[10px] px-2.5 py-1 rounded border border-slate-800">
              <UserCheck className="h-3 w-3 text-amber-400 mr-1" />
              <span>Certified Q-Grader Assistant</span>
            </div>
          </div>

          {/* Message List Area */}
          <div className="flex-1 overflow-y-auto p-5 bg-stone-50/50 space-y-4">
            {messages.map((m) => {
              const isBot = m.sender === 'bot';
              return (
                <div
                  key={m.id}
                  className={`flex ${isBot ? 'justify-start' : 'justify-end'} animate-fade-in`}
                >
                  <div className={`max-w-[75%] rounded-xl px-4 py-3 text-xs leading-relaxed font-sans shadow-sm ${
                    isBot 
                      ? 'bg-white text-stone-800 border-l-4 border-amber-400 rounded-tl-none' 
                      : 'bg-[#0c2340] text-[#fcfbf7] rounded-tr-none'
                  }`}>
                    <p className="whitespace-pre-line">{m.text}</p>
                    <span className="block text-[9px] text-stone-400 text-right mt-1.5 font-mono select-none">
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}
            <div ref={chatBottomRef} />
          </div>

          {/* Form message submission */}
          <form 
            onSubmit={handleSendMessage}
            className="border-t border-stone-200 p-3.5 bg-white flex space-x-3 items-center"
          >
            <input
              type="text"
              placeholder="Ask me something: 'Roast date', 'SCA Rating', 'Best brewing grind'..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 py-2.5 px-4 outline-none border border-stone-200 rounded-lg text-xs font-sans text-stone-800 focus:ring-1 focus:ring-[#0c2340] focus:border-[#0c2340]"
            />
            <button
              type="submit"
              className="bg-[#0c2340] hover:bg-slate-900 text-[#fcfbf7] h-10 w-10 rounded-lg flex items-center justify-center transition-colors shadow shrink-0"
              title="Submit message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
