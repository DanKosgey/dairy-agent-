import { useState } from 'react';

export function StaffChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'system', text: 'Welcome to Staff Support! How can we help?' }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: 'me', text: input }]);
    setInput('');
    // TODO: Integrate with backend or admin chat
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open ? (
        <div className="w-80 bg-white rounded-xl shadow-lg border p-4 flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-emerald-700">Staff Chat</span>
            <button onClick={()=>setOpen(false)} className="text-gray-400 hover:text-red-500">✕</button>
          </div>
          <div className="flex-1 overflow-y-auto mb-2 max-h-60">
            {messages.map((m,i)=>(
              <div key={i} className={`mb-2 ${m.from==='me'?'text-right':''}`}>
                <span className={`inline-block px-3 py-1 rounded-lg ${m.from==='me'?'bg-emerald-100 text-emerald-700':'bg-gray-100 text-gray-700'}`}>{m.text}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              className="flex-1 border rounded px-2 py-1"
              value={input}
              onChange={e=>setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={e=>e.key==='Enter'&&send()}
            />
            <button className="bg-emerald-600 text-white px-3 py-1 rounded" onClick={send}>Send</button>
          </div>
        </div>
      ) : (
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-full shadow-lg" onClick={()=>setOpen(true)}>
          💬 Staff Chat
        </button>
      )}
    </div>
  );
}
