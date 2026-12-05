import data from "@/app/lib/data.json";
import QuizContent from "./QuizContent";
import ProgressBar from "./ProgressBar";

export interface QuizProps {
  params: Promise<{ subject: string }>;
}

export async function Quiz({ params }: QuizProps) {
  const { subject } = await params;

  const questions = data.quizzes.find(
    (testTheme) => testTheme.title.toLowerCase() === subject,
  )?.questions;

  if (!questions) {
    return null;
  }

  return (
    <div className="mt-8">
      <QuizContent questions={questions} />
    </div>
  );
}
