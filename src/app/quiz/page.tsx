"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getStoredAgeGroup } from "@/lib/storage";
import type { AgeGroupId } from "@/lib/age-groups";
import type { QuizQuestion } from "@/lib/types";

function QuizContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const subject = searchParams.get("subject") ?? "";

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroupId>("7-9");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [showFinal, setShowFinal] = useState(false);

  const fetchQuiz = useCallback(
    async (ag: AgeGroupId) => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("/api/quiz", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subject, ageGroup: ag }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setQuestions(data.questions);
      } catch {
        setError("Ops! Não consegui criar o quiz. Tente novamente.");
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
    fetchQuiz(ag);
  }, [subject, router, fetchQuiz]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🎮</div>
          <p className="text-violet-500 font-bold text-xl">Preparando o quiz...</p>
          <p className="text-gray-400 mt-2">A Profa. Luna está criando perguntas divertidas!</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center bg-white rounded-3xl p-8 shadow-lg max-w-md w-full">
          <div className="text-5xl mb-4">😅</div>
          <p className="text-red-500 font-bold mb-4">{error}</p>
          <button
            onClick={() => fetchQuiz(ageGroup)}
            className="bg-violet-600 text-white font-bold px-6 py-3 rounded-2xl hover:bg-violet-700 transition-colors"
          >
            Tentar novamente 🔄
          </button>
        </div>
      </main>
    );
  }

  if (showFinal) {
    const total = questions.length;
    const percentage = total > 0 ? (correctCount / total) * 100 : 0;
    const emoji =
      percentage === 100 ? "🏆" : percentage >= 80 ? "🌟" : percentage >= 60 ? "😊" : percentage >= 40 ? "😅" : "💪";
    const message =
      percentage === 100
        ? "Incrível! Você acertou tudo!"
        : percentage >= 80
        ? "Parabéns, você foi muito bem!"
        : percentage >= 60
        ? "Bom trabalho! Continue estudando!"
        : percentage >= 40
        ? "Continue tentando, você vai melhorar!"
        : "Não desista! Revise o assunto e tente de novo!";

    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center animate-bounce-in">
          <div className="text-8xl mb-4">{emoji}</div>
          <h2 className="text-3xl font-black text-violet-700 mb-2">
            {correctCount} de {total} acertos!
          </h2>
          <p className="text-gray-500 font-semibold mb-8">{message}</p>

          <div className="bg-gray-100 rounded-full h-4 mb-8 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-green-500 rounded-full transition-all duration-1000"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="space-y-3">
            <button
              onClick={() => router.push(`/learn?subject=${encodeURIComponent(subject)}`)}
              className="w-full bg-violet-100 text-violet-700 font-bold py-3 rounded-2xl hover:bg-violet-200 transition-colors"
            >
              📚 Revisar a matéria
            </button>
            <button
              onClick={() => router.push("/")}
              className="w-full bg-violet-600 text-white font-bold py-3 rounded-2xl hover:bg-violet-700 transition-colors"
            >
              🚀 Estudar outro assunto
            </button>
          </div>
        </div>
      </main>
    );
  }

  const currentQuestion = questions[currentIndex];
  if (!currentQuestion) return null;

  const isAnswered = selectedAnswer !== null;

  function handleAnswer(index: number) {
    if (isAnswered) return;
    setSelectedAnswer(index);
    if (index === currentQuestion.correta) {
      setCorrectCount((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (currentIndex + 1 >= questions.length) {
      setShowFinal(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    }
  }

  return (
    <main className="min-h-screen p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold text-violet-500">
              Pergunta {currentIndex + 1} de {questions.length}
            </span>
            <span className="text-sm font-bold text-green-600">
              {correctCount} ✓ acertos
            </span>
          </div>
          <div className="bg-violet-100 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-violet-500 rounded-full transition-all duration-300"
              style={{ width: `${(currentIndex / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          <p className="text-xl font-black text-gray-800 mb-6 leading-relaxed">
            {currentQuestion.pergunta}
          </p>

          <div className="space-y-3">
            {currentQuestion.opcoes.map((opcao, index) => {
              let cls =
                "w-full text-left px-5 py-4 rounded-2xl font-bold border-2 transition-all ";
              if (!isAnswered) {
                cls += "border-gray-200 hover:border-violet-400 hover:bg-violet-50 cursor-pointer text-gray-700";
              } else if (index === currentQuestion.correta) {
                cls += "border-green-500 bg-green-50 text-green-700";
              } else if (index === selectedAnswer) {
                cls += "border-red-400 bg-red-50 text-red-600";
              } else {
                cls += "border-gray-100 bg-gray-50 text-gray-400 opacity-60";
              }

              const letter = ["A", "B", "C", "D"][index];
              const suffix =
                isAnswered && index === currentQuestion.correta
                  ? " ✓"
                  : isAnswered && index === selectedAnswer && index !== currentQuestion.correta
                  ? " ✗"
                  : "";

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={isAnswered}
                  className={cls}
                >
                  <span className="text-violet-400 font-black mr-3">{letter}.</span>
                  {opcao}
                  {suffix}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="mt-6 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-2xl animate-fade-in">
              <p className="font-black text-yellow-700 text-sm uppercase mb-1">
                {selectedAnswer === currentQuestion.correta ? "🎉 Correto!" : "💡 Veja a explicação:"}
              </p>
              <p className="text-gray-700 font-semibold">{currentQuestion.explicacao}</p>
            </div>
          )}

          {isAnswered && (
            <button
              onClick={handleNext}
              className="mt-6 w-full bg-violet-600 hover:bg-violet-700 text-white font-black text-lg py-4 rounded-2xl transition-all transform hover:scale-105 active:scale-95 animate-fade-in"
            >
              {currentIndex + 1 >= questions.length ? "Ver resultado! 🏆" : "Próxima pergunta →"}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-5xl animate-bounce">🎮</div>
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}
