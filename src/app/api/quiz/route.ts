import { NextRequest, NextResponse } from "next/server";
import { generateQuiz } from "@/lib/claude";
import { type AgeGroupId } from "@/lib/age-groups";

export async function POST(req: NextRequest) {
  try {
    const { subject, ageGroup } = (await req.json()) as {
      subject: string;
      ageGroup: AgeGroupId;
    };

    if (!subject?.trim()) {
      return NextResponse.json({ error: "Assunto não informado" }, { status: 400 });
    }

    const questions = await generateQuiz(subject.trim(), ageGroup ?? "7-9");
    return NextResponse.json({ questions });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Erro ao gerar o quiz" }, { status: 500 });
  }
}
