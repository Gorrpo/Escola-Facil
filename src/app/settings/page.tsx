"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AGE_GROUPS, type AgeGroupId } from "@/lib/age-groups";
import { getStoredAgeGroup, storeAgeGroup } from "@/lib/storage";

export default function SettingsPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<AgeGroupId>("7-9");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSelected(getStoredAgeGroup());
  }, []);

  function handleSave() {
    storeAgeGroup(selected);
    setSaved(true);
    setTimeout(() => router.push("/"), 800);
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <button
          onClick={() => router.push("/")}
          className="mb-6 text-violet-500 hover:text-violet-700 font-bold flex items-center gap-2 transition-colors"
        >
          ← Voltar
        </button>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">⚙️</div>
            <h1 className="text-2xl font-black text-violet-700">Configurações</h1>
            <p className="text-gray-500 font-semibold mt-1">Qual é a faixa etária?</p>
          </div>

          <div className="space-y-3">
            {AGE_GROUPS.map((group) => (
              <button
                key={group.id}
                onClick={() => setSelected(group.id)}
                className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-bold transition-all ${
                  selected === group.id
                    ? "border-violet-500 bg-violet-50 text-violet-700"
                    : "border-gray-200 text-gray-600 hover:border-violet-200 hover:bg-violet-50"
                }`}
              >
                {group.label}
                {selected === group.id && (
                  <span className="float-right text-violet-500">✓</span>
                )}
              </button>
            ))}
          </div>

          <button
            onClick={handleSave}
            disabled={saved}
            className="mt-8 w-full bg-violet-600 hover:bg-violet-700 disabled:bg-green-500 text-white font-black text-lg py-4 rounded-2xl transition-all transform hover:scale-105 active:scale-95"
          >
            {saved ? "✓ Salvo!" : "Salvar e voltar"}
          </button>
        </div>
      </div>
    </main>
  );
}
