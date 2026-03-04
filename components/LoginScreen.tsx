import { FormEvent, useState } from "react";

type Props = { onLogin: (name: string) => void };

export const LoginScreen = ({ onLogin }: Props) => {
  const [name, setName] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onLogin(name.trim());
  };

  return (
    <section className="min-h-screen bg-space flex items-center justify-center px-4">
      <form onSubmit={submit} className="glass-card w-full max-w-md p-8">
        <label className="block text-sm mb-3 text-slate-300">اكتب اسمك</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-2xl border border-white/20 bg-black/25 px-4 py-3 outline-none focus:border-cyan-300"
        />
        <button className="glow-btn w-full mt-5">دخول</button>
      </form>
    </section>
  );
};
