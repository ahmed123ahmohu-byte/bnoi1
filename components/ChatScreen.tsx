import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Message, useNexaStore } from "../hooks/useNexaStore";
import { generateNexaReply } from "../lib/nexaBrain";
import { extractCodeBlock } from "../utils/code";

export const ChatScreen = () => {
  const [input, setInput] = useState("");
  const { userName, messages, addMessage, setThinking, isThinking, toggleTheme, darkMode, clearMessages } = useNexaStore();

  const latestCode = useMemo(() => {
    const assistantMessage = [...messages].reverse().find((m) => m.role === "assistant");
    return assistantMessage ? extractCodeBlock(assistantMessage.content) : null;
  }, [messages]);

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), role: "user", content: input.trim() };
    addMessage(userMsg);
    setInput("");
    setThinking(true);

    setTimeout(() => {
      const reply = generateNexaReply(userName, userMsg.content);
      addMessage({ id: Date.now() + 1, role: "assistant", content: reply });
      setThinking(false);
    }, 700);
  };

  return (
    <section className="min-h-screen bg-space p-4 md:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl md:text-2xl">أهلاً يا {userName} 👋 مستعد نبدأ ونبني المستقبل؟</h1>
        <div className="flex gap-2">
          <button className="neo-chip" onClick={toggleTheme}>{darkMode ? "☀️" : "🌙"}</button>
          <button className="neo-chip" onClick={clearMessages}>🧹</button>
        </div>
      </div>

      <div className={`grid gap-4 ${latestCode ? "md:grid-cols-2" : "grid-cols-1"}`}>
        {latestCode && (
          <div className="glass-card p-3 min-h-[420px]">
            <h3 className="mb-2 text-cyan-200">Live Preview</h3>
            <iframe
              title="preview"
              className="w-full h-[360px] rounded-2xl bg-white"
              srcDoc={latestCode.lang === "html" ? latestCode.code : `<pre>${latestCode.code.replace(/</g, "&lt;")}</pre>`}
            />
          </div>
        )}

        <div className="glass-card p-4 min-h-[420px] flex flex-col">
          <div className="flex-1 overflow-auto space-y-3 pb-3">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl px-4 py-3 whitespace-pre-wrap ${msg.role === "user" ? "bg-cyan-500/25 ml-8" : "bg-white/10 mr-8"}`}
              >
                {msg.content}
              </motion.div>
            ))}
            {isThinking && <div className="typing">Nexa is thinking...</div>}
          </div>

          <form onSubmit={send} className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب رسالتك..."
              className="flex-1 rounded-2xl border border-white/20 bg-black/25 px-4 py-3 outline-none focus:border-cyan-300"
            />
            <button className="glow-btn">إرسال</button>
          </form>
        </div>
      </div>
    </section>
  );
};
