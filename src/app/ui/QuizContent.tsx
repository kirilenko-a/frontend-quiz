"use client";

import { useState } from "react";
import QuestionInfo from "./QuestionInfo";
import { type Question } from "../lib/definitions";

interface QuizContentProps {
  questions: Question[];
}

export default function QuizContent({ questions }: QuizContentProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <QuestionInfo
      current={currentIndex + 1}
      amount={questions.length}
      question={questions[currentIndex].question}
    />
  );
}
