"use client";

import { useState } from "react";
import QuestionInfo from "./QuestionInfo";
import { type Question } from "@/app/lib/definitions";
import ProgressBar from "./ProgressBar";

interface QuizContentProps {
  questions: Question[];
}

export default function QuizContent({ questions }: QuizContentProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="flex flex-col gap-6">
      <QuestionInfo
        current={currentIndex + 1}
        amount={questions.length}
        question={questions[currentIndex].question}
      />
      <ProgressBar max={questions.length} value={currentIndex + 1} />
    </div>
  );
}
