import data from "@/app/lib/data.json";
import QuizContent from "./QuizContent";
import { notFound } from "next/navigation";

export interface QuizProps {
  params: Promise<{ subject: string }>;
}

export async function Quiz({ params }: QuizProps) {
  const { subject } = await params;

  const questions = data.quizzes.find(
    (testTheme) => testTheme.title.toLowerCase() === subject,
  )?.questions;

  if (!questions) {
    notFound();
  }

  return (
    <div className="mt-8">
      <QuizContent questions={questions} />
    </div>
  );
}
