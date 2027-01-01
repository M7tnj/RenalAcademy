import { NextResponse } from "next/server";
import { library } from "@/data/resources";
import { questions } from "@/data/assessments";
import { cases } from "@/data/cases";
import { realImages } from "@/data/realimages";
import { lectures } from "@/data/videos";
import { guidelineTables } from "@/data/advanced";
import { imageQuestions, patternQuestions } from "@/data/challenges";
import { q1 } from "@/data/q1";
import { q2 } from "@/data/q2";
import { q3 } from "@/data/q3";
import { q4 } from "@/data/q4";

const modules = [...q1, ...q2, ...q3, ...q4];
const units = modules.flatMap((m) => m.units.map((u) => ({
  id: u.id, module: u.module, title: u.title, minutes: u.minutes,
  keyPoints: u.keyPoints.length, traps: u.traps.length,
  paragraphs: u.body.length, resources: u.resources.length
})));

export async function GET() {
  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    schema: {
      resources: "library resources: title, kind, tier, url, note, verification",
      units: "51 teaching units: id, module, title, minutes, counts",
      questions: "assessment bank: id, module, level, stem, options, answer, explanation, source",
      cases: "sign-out cases: id, title, difficulty, steps, differential size",
      media: "real micrographs: key, title, license, artist, source page, units",
      lectures: "verified lecture videos: id, title, channel, module, unit, checked",
      tables: "guideline tables: id, module, title, source, rows",
      imageQuestions: "image-challenge items",
      patternQuestions: "IF pattern-match items"
    },
    resources: library,
    units,
    questions,
    cases: cases.map((c) => ({
      id: c.id, title: c.title, subtitle: c.subtitle, difficulty: c.difficulty,
      steps: c.steps.length, differential: c.finalDifferential.length
    })),
    media: realImages,
    lectures,
    tables: guidelineTables.map((t) => ({
      id: t.id, module: t.module, title: t.title, source: t.source,
      columns: t.columns, rows: t.rows.length
    })),
    imageQuestions,
    patternQuestions
  });
}
