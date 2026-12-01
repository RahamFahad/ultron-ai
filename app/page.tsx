'use client';
import { useState } from 'react';
import { Mic, MicOff, Send, ShieldAlert, Cpu } from 'lucide-react';

export default function UltronApp() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    { role: 'assistant', content: 'Boss. Ultron online. Systems nominal. What are your orders?' }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const newMessages = [...messages, { role: 'user', content: query }];
    setMessages(newMessages);
    setInput('');

    setTimeout(() => {
      const reply = `Boss, processing request: "${query}". All systems secured.`;
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      speak(reply);
    }, 1000);
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 0.8;
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleMic = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition not supported in this browser. Use Chrome or mobile.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    if (isListening) {
      setIsListening(false);
      recognition.stop();
    } else {
      setIsListening(true);
      recognition.start();
      recognition.onresult = (event: any) => {
        const speechToText = event.results[0][0].transcript;
        setInput(speechToText);
        setIsListening(false);
        handleSend(speechToText);
      };
      recognition.onerror = () => setIsListening(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-black text-red-500 p-6 font-mono">
      <div className="w-full max-w-2xl flex items-center justify-between border-b border-red-900/50 pb-4">
        <div className="flex items-center gap-2">
          <Cpu className="w-6 h-6 animate-pulse text-cyan-400" />
          <h1 className="text-xl font-bold tracking-widest text-red-500">ULTRON v1.0</h1>
        </div>
        <div className="text-xs text-cyan-400 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span> ONLINE
        </div>
      </div>

      <div className="flex flex-col items-center justify-center my-auto py-12">
        <div className={`relative w-40 h-40 rounded-full border-4 border-red-600/40 flex items-center justify-center transition-all duration-500 ${isSpeaking ? 'scale-110 shadow-[0_0_50px_rgba(255,0,0,0.8)]' : 'shadow-[0_0_20px_rgba(255,0,0,0.3)]'}`}>
          <div className="absolute inset-2 rounded-full border border-cyan-500/50 animate-spin"></div>
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-600 to-black flex items-center justify-center shadow-inner">
            <ShieldAlert className={`w-10 h-10 text-white ${isListening ? 'animate-bounce text-cyan-400' : ''}`} />
          </div>
        </div>
        <p className="mt-6 text-xs text-cyan-400 tracking-wider">
          {isListening ? 'LISTENING TO BOSS...' : isSpeaking ? 'ULTRON SPEAKING...' : 'STANDBY MODE'}
        </p>
      </div>

      <div className="w-full max-w-2xl bg-zinc-950 border border-red-900/30 rounded-lg p-4 h-48 overflow-y-auto mb-4 text-sm shadow-inner">
        {messages.map((m, i) => (
          <div key={i} className={`mb-3 ${m.role === 'user' ? 'text-cyan-400 text-right' : 'text-red-400 text-left'}`}>
            <span className="text-xs opacity-50 block mb-1">{m.role === 'user' ? 'BOSS' : 'ULTRON'}</span>
            <p className="bg-black/40 p-2 rounded inline-block border border-red-900/20">{m.content}</p>
          </div>
        ))}
      </div>

      <div className="w-full max-w-2xl flex gap-2">
        <button
          onClick={toggleMic}
          className={`p-3 rounded-lg border ${isListening ? 'bg-red-600 text-white border-red-400' : 'bg-black text-red-500 border-red-900'} transition-all`}
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Speak or type your command, Boss..."
          className="flex-1 bg-black border border-red-900/50 rounded-lg px-4 text-red-400 placeholder-red-900/50 focus:outline-none focus:border-red-600"
        />
        <button
          onClick={() => handleSend()}
          className="bg-red-950 hover:bg-red-900 text-red-400 border border-red-800 px-5 rounded-lg transition-all"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </main>
  );
}
