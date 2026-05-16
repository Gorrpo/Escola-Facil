export const AGE_GROUPS = [
  {
    id: "4-6",
    label: "4 – 6 anos 🧸",
    instruction:
      "use frases muito curtas (máximo 8 palavras), palavras simples do dia a dia, compare com brinquedos, animais e situações familiares, use bastante imaginação e fantasia",
  },
  {
    id: "7-9",
    label: "7 – 9 anos 🎒",
    instruction:
      "use analogias do cotidiano, frases médias e claras, evite jargões técnicos, use exemplos de brincadeiras, escola e família",
  },
  {
    id: "10-12",
    label: "10 – 12 anos 🎮",
    instruction:
      "pode usar vocabulário moderado, exemplos de filmes, jogos e esportes populares, pode introduzir conceitos levemente mais complexos com boa explicação",
  },
  {
    id: "13-15",
    label: "13 – 15 anos 🚀",
    instruction:
      "use linguagem adequada para adolescentes, pode mencionar ciência, cultura pop, tecnologia e conceitos intermediários, seja direto e interessante",
  },
] as const;

export type AgeGroupId = (typeof AGE_GROUPS)[number]["id"];

export function getAgeInstruction(id: AgeGroupId): string {
  return AGE_GROUPS.find((g) => g.id === id)?.instruction ?? AGE_GROUPS[1].instruction;
}

export function getAgeLabel(id: AgeGroupId): string {
  return AGE_GROUPS.find((g) => g.id === id)?.label ?? AGE_GROUPS[1].label;
}
