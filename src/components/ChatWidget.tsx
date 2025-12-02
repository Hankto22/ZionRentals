import React, { useState } from "react";

type Msg = { from: "user" | "bot"; text: string };

export const ChatWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hi 👋 How can we help with your rental?" },
  ]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg: Msg = { from: "user", text: input.trim() };
    setMsgs((m) => [...m, userMsg, { from: "bot", text: "Thanks! Our team will respond shortly." }]);
    setInput("");
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 z-40 w-72 rounded-3xl border border-slate-700 bg-slate-950 shadow-xl flex flex-col">
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-700">
            <p className="text-xs text-slate-100">ZionRentals Live Chat</p>
            <button
              className="text-xs text-slate-400"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto px-3 py-2 text-xs">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[80%] rounded-2xl px-3 py-1 ${
                  m.from === "user"
                    ? "ml-auto bg-cyan-500 text-slate-900"
                    : "mr-auto bg-slate-800 text-slate-100"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1 border-t border-slate-700 px-2 py-2">
            <input
              className="flex-1 rounded-full bg-slate-900 px-3 py-1 text-xs outline-none"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <button
              onClick={send}
              className="rounded-full bg-cyan-400 px-3 py-1 text-xs text-slate-900"
            >
              ➤
            </button>
          </div>
        </div>
      )}

      <button
        className="fixed bottom-5 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 text-xl text-slate-950 shadow-lg"
        onClick={() => setOpen(!open)}
      >
        💬
      </button>
    </>
  );
};