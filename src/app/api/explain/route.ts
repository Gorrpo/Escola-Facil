import { NextRequest, NextResponse } from "next/server";
import { explainSubject } from "@/lib/claude";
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

    const explanation = await explainSubject(subject.trim(), ageGroup ?? "7-9");
    return NextResponse.json({ explanation });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Erro ao gerar a explicação" }, { status: 500 });
  }
}
