import data from "@/app/lib/data.json";
import Welcome from "@/app/ui/Welcome";
import { Suspense } from "react";
import { Quiz, type QuizProps } from "@/app/ui/Quiz";

export function generateStaticParams() {
  return data.quizzes.map((subject) => ({
    subject: subject.title.toLowerCase(),
  }));
}

export default function Page({ params }: QuizProps) {
  return (
    <Suspense fallback={<Welcome />}>
      <Quiz params={params} />
    </Suspense>
  );
}
