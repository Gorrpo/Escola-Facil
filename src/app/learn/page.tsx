"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getStoredAgeGroup } from "@/lib/storage";
import type { AgeGroupId } from "@/lib/age-groups";

function LearnContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const subject = searchParams.get("subject") ?? "";

  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroupId>("7-9");

  const fetchExplanation = useCallback(
    async (ag: AgeGroupId) => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("/api/explain", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subject, ageGroup: ag }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setExplanation(data.explanation);
      } catch {
        setError("Ops! Algo deu errado. Tente novamente.");
      } finally {
        setLoading(false);
      }
    },
    [subject]
  );

  useEffect(() => {
    if (!subject) {
      router.replace("/");
      return;
    }
    const ag = getStoredAgeGroup();
    setAgeGroup(ag);
    fetchExplanation(ag);
  }, [subject, router, fetchExplanation]);

  return (
    <main className="min-h-screen p-6">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => router.push("/")}
          className="mb-6 text-violet-500 hover:text-violet-700 font-bold flex items-center gap-2 transition-colors"
        >
          ← Voltar
        </button>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">📚</span>
            <div>
              <p className="text-sm font-bold text-violet-400 uppercase tracking-wide">
                Aprendendo sobre
              </p>
              <h1 className="text-2xl font-black text-violet-700">{subject}</h1>
            </div>
          </div>

          {loading && (
            <div className="text-center py-12">
              <div className="text-5xl mb-4 animate-bounce">🔍</div>
              <p className="text-violet-500 font-bold text-lg">
                A Profa. Luna está preparando a explicação...
              </p>
              <p className="text-gray-400 text-sm mt-2">Isso pode levar alguns segundinhos ⏳</p>
            </div>
          )}

          {error && (
            <div className="text-center py-8">
              <p className="text-red-500 font-bold mb-4">{error}</p>
              <button
                onClick={() => fetchExplanation(ageGroup)}
                className="bg-violet-600 text-white font-bold px-6 py-3 rounded-2xl hover:bg-violet-700 transition-colors"
              >
                Tentar novamente 🔄
              </button>
            </div>
          )}

          {!loading && !error && explanation && (
            <div className="animate-fade-in">
              <div className="space-y-1">
                {explanation.split("\n").map((line, i) => {
                  if (!line.trim()) return <div key={i} className="h-2" />;

                  if (line.startsWith("🌟")) {
                    return (
                      <div
                        key={i}
                        className="mt-4 bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4"
                      >
                        <p className="text-gray-700 font-bold">{line}</p>
                      </div>
                    );
                  }

                  if (line.startsWith("•") || line.startsWith("-")) {
                    return (
                      <p key={i} className="ml-4 text-gray-700 font-semibold leading-relaxed">
                        {line}
                      </p>
                    );
                  }

                  if (line.startsWith("#")) {
                    return (
                      <h2 key={i} className="text-lg font-black text-violet-700 mt-4">
                        {line.replace(/^#+\s*/, "")}
                      </h2>
                    );
                  }

                  return (
                    <p key={i} className="text-gray-700 leading-relaxed font-medium">
                      {line}
                    </p>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-violet-100">
                <button
                  onClick={() =>
                    router.push(`/quiz?subject=${encodeURIComponent(subject)}`)
                  }
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-black text-xl py-4 rounded-2xl transition-all transform hover:scale-105 active:scale-95 shadow-md"
                >
                  Vamos jogar! 🎮
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function LearnPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-5xl animate-bounce">📚</div>
        </div>
      }
    >
      <LearnContent />
    </Suspense>
  );
}
