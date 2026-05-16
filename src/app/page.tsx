"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getStoredAgeGroup } from "@/lib/storage";
import { getAgeLabel } from "@/lib/age-groups";
import type { AgeGroupId } from "@/lib/age-groups";

export default function Home() {
  const [subject, setSubject] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroupId>("7-9");
  const router = useRouter();

  useEffect(() => {
    setAgeGroup(getStoredAgeGroup());
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim()) return;
    router.push(`/learn?subject=${encodeURIComponent(subject.trim())}`);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-10">
          <div className="text-7xl mb-4">🦋</div>
          <h1 className="text-4xl font-black text-violet-700 mb-2">Escola Fácil</h1>
          <p className="text-lg text-violet-500 font-semibold">
            O que você quer aprender hoje?
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-lg p-8 space-y-5">
          <div>
            <label
              htmlFor="subject"
              className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wide"
            >
              Escreva o assunto ✏️
            </label>
            <input
              id="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Ex: Fotossíntese, Sistema Solar, Frações..."
              className="w-full rounded-2xl border-2 border-violet-200 px-5 py-4 text-lg font-semibold text-gray-700 placeholder-gray-300 focus:outline-none focus:border-violet-500 transition-colors"
              autoFocus
            />
          </div>

          <button
            type="submit"
            disabled={!subject.trim()}
            className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-black text-xl py-4 rounded-2xl transition-all transform hover:scale-105 active:scale-95 shadow-md"
          >
            Quero aprender! 🚀
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/settings"
            className="inline-flex items-center gap-2 text-violet-500 hover:text-violet-700 font-semibold transition-colors"
          >
            ⚙️ Faixa etária:{" "}
            <span className="font-black">{getAgeLabel(ageGroup)}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
