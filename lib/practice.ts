import type { PracticeQuestion } from "@/data/types";

export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

function numericValue(value: string) {
  const trimmed = value.trim();
  const fraction = trimmed.match(/^([+-]?\d+(?:\.\d+)?)\s*\/\s*([+-]?\d+(?:\.\d+)?)$/);

  if (fraction) {
    const denominator = Number(fraction[2]);
    return denominator === 0 ? null : Number(fraction[1]) / denominator;
  }

  return /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(trimmed) ? Number(trimmed) : null;
}

function normalizeExpression(value: string) {
  return value
    .toLowerCase()
    .replace(/\\left|\\right/g, "")
    .replace(/\\neq|\\ne/g, "!=")
    .replace(/≠/g, "!=")
    .replace(/\\infty|infinity|inf/g, "∞")
    .replace(/\\sqrt|sqrt/g, "sqrt")
    .replace(/√/g, "sqrt")
    .replace(/[−–]/g, "-")
    .replace(/[×·]/g, "*")
    .replace(/\s+/g, "")
    .replace(/\$/g, "");
}

export function matchesShortAnswer(
  expected: string,
  submitted: string,
  tolerance = 1e-8,
) {
  const expectedNumber = numericValue(expected);
  const submittedNumber = numericValue(submitted);

  if (expectedNumber !== null && submittedNumber !== null) {
    return Math.abs(expectedNumber - submittedNumber) <=
      tolerance * Math.max(1, Math.abs(expectedNumber));
  }

  return normalizeExpression(expected) === normalizeExpression(submitted);
}

export function gradeAnswer(
  question: PracticeQuestion,
  submitted: string | boolean,
) {
  if (question.type === "essay") return undefined;
  if (question.type === "mcq") {
    return submitted === question.answer;
  }
  if (question.type === "true-false") {
    return submitted === question.answer;
  }

  return typeof submitted === "string" &&
    matchesShortAnswer(question.answer, submitted, question.tolerance);
}
