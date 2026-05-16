import Anthropic from "@anthropic-ai/sdk";
import { getAgeInstruction, type AgeGroupId } from "./age-groups";
import type { QuizQuestion } from "./types";

const anthropic = new Anthropic();

export async function explainSubject(subject: string, ageGroup: AgeGroupId): Promise<string> {
  const instruction = getAgeInstruction(ageGroup);
  const msg = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1200,
    system: `Você é a Profa. Luna, uma professora carinhosa, entusiasmada e divertida que adora ensinar.
Explique o assunto solicitado: ${instruction}.
Use emojis moderados para tornar o texto alegre.
Organize em parágrafos curtos. Use bullet points com "•" quando listar itens.
Inclua uma curiosidade incrível no final, precedida por "🌟 Curiosidade Incrível:".
Seja factual, precisa e empolgante! Responda sempre em português do Brasil.`,
    messages: [{ role: "user", content: `Explique para mim: ${subject}` }],
  });

  const block = msg.content[0];
  if (block.type !== "text") throw new Error("Resposta inesperada da IA");
  return block.text;
}

export async function generateQuiz(subject: string, ageGroup: AgeGroupId): Promise<QuizQuestion[]> {
  const instruction = getAgeInstruction(ageGroup);
  const msg = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1200,
    system: `Você é uma professora criando um quiz educativo divertido.
${instruction}.
Responda APENAS com JSON válido, sem texto antes ou depois, sem markdown, sem blocos de código.
Formato obrigatório (array com 5 objetos):
[{"pergunta":"...","opcoes":["opção A","opção B","opção C","opção D"],"correta":0,"explicacao":"..."}]
O campo "correta" é o índice (0 a 3) da resposta correta no array "opcoes".
A explicação deve ser breve, confirmar a resposta certa e ser divertida.
Responda em português do Brasil.`,
    messages: [{ role: "user", content: `Crie 5 perguntas de múltipla escolha sobre: ${subject}` }],
  });

  const block = msg.content[0];
  if (block.type !== "text") throw new Error("Resposta inesperada da IA");
  return JSON.parse(block.text) as QuizQuestion[];
}
