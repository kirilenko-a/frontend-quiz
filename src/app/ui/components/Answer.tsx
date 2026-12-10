import clsx from "clsx";
import Image from "next/image";

interface AnswerProps {
  label: string;
  answer: string;
  onAnswerSelect: (answer: string) => void;
  isSelected: boolean;
  isCorrect: boolean;
  isSubmitted: boolean;
}

export default function Answer({
  label,
  answer,
  isSelected,
  isCorrect,
  isSubmitted,
  onAnswerSelect,
}: AnswerProps) {
  return (
    <button
      type="button"
      className={clsx(
        "flex w-full cursor-pointer items-center justify-between rounded-md bg-white p-4 preset-4-mobile",
        { "ring-3 ring-green-500": isCorrect && isSelected && isSubmitted },
        { "ring-3 ring-red-500": isSelected && !isCorrect && isSubmitted },
        { "ring-3 ring-purple-600": isSelected && !isSubmitted },
      )}
      onClick={() => onAnswerSelect(answer)}
      aria-pressed={isSelected}
      disabled={isSubmitted}
    >
      <span className="flex items-center gap-4">
        <span
          className={clsx(
            "rounded-md px-3.5 py-2.75",
            { "bg-grey-50 text-grey-500": !isSelected },
            { "bg-purple-600 text-white": isSelected && !isSubmitted },
            {
              "bg-red-500 text-white": isSelected && !isCorrect && isSubmitted,
            },
            {
              "bg-green-500 text-white": isCorrect && isSelected && isSubmitted,
            },
          )}
        >
          {label}
        </span>
        <span className="text-left text-blue-900">{answer}</span>
      </span>
      {isCorrect && isSubmitted && isSelected && (
        <Image
          src={"/assets/images/icon-correct.svg"}
          alt="Correct answer"
          width={30}
          height={30}
        ></Image>
      )}
      {!isCorrect && isSubmitted && isSelected && (
        <Image
          src={"/assets/images/icon-incorrect.svg"}
          alt="Incorrect answer"
          width={30}
          height={30}
        ></Image>
      )}
    </button>
  );
}
