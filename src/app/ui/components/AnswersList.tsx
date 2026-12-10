import Answer from "./Answer";

interface AnswersListProps {
  options: string[];
  onAnswerSelect: (answer: string) => void;
  selectedAnswer: string | null;
  isCorrect: boolean;
  isSubmitted: boolean;
}

export default function AnswersList({
  options,
  onAnswerSelect,
  selectedAnswer,
  isCorrect,
  isSubmitted,
}: AnswersListProps) {
  const labels = ["A", "B", "C", "D"];

  return (
    <div className="flex flex-col gap-4">
      {options.map((answer, index) => (
        <Answer
          key={answer}
          answer={answer}
          label={labels[index]}
          onAnswerSelect={onAnswerSelect}
          isSelected={answer === selectedAnswer}
          isCorrect={isCorrect}
          isSubmitted={isSubmitted}
        />
      ))}
    </div>
  );
}
