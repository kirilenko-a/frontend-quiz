"use client";

import { useState } from "react";
import QuestionInfo from "./QuestionInfo";
import { type Question } from "@/app/lib/definitions";
import ProgressBar from "./ProgressBar";
import AnswersList from "./AnswersList";

interface QuizContentProps {
  questions: Question[];
}

export default function QuizContent({ questions }: QuizContentProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const options = questions[currentIndex].options;

  return (
    <main className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <QuestionInfo
          current={currentIndex + 1}
          amount={questions.length}
          question={questions[currentIndex].question}
        />
        <ProgressBar max={questions.length} value={currentIndex + 1} />
      </div>

      <AnswersList
        options={options}
        onAnswerSelect={handleAnswerSelect}
        selectedAnswer={selectedAnswer}
      />
    </main>
  );
}
