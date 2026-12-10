"use client";

import { useState } from "react";
import QuestionInfo from "./QuestionInfo";
import { type Question } from "@/app/lib/definitions";
import ProgressBar from "./ProgressBar";
import AnswersList from "./AnswersList";
import SubmitButton from "./SubmitButton";

interface QuizContentProps {
  questions: Question[];
}

export default function QuizContent({ questions }: QuizContentProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const options = questions[currentIndex].options;
  const isDisabled = selectedAnswer === null;
  const rightAnswer = questions[currentIndex].answer;
  const isAnswerCorrect = selectedAnswer === rightAnswer;

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleNextQuestion = () => {
    setIsSubmitted(false);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }

    setSelectedAnswer(null);
  };

  const handleSubmitAnswer = () => {
    setIsSubmitted(true);
  };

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

      <div className="flex flex-col gap-4">
        <AnswersList
          options={options}
          onAnswerSelect={handleAnswerSelect}
          selectedAnswer={selectedAnswer}
          isCorrect={isAnswerCorrect}
          isSubmitted={isSubmitted}
        />

        <SubmitButton
          label={isSubmitted ? "Next question" : "Submit answer"}
          disabled={isDisabled}
          onSubmit={isSubmitted ? handleNextQuestion : handleSubmitAnswer}
        />
      </div>
    </main>
  );
}
