import clsx from "clsx";

interface AnswerProps {
  label: string;
  answer: string;
  onAnswerSelect: (answer: string) => void;
  isSelected: boolean;
}

export default function Answer({
  label,
  answer,
  isSelected,
  onAnswerSelect,
}: AnswerProps) {
  return (
    <button
      type="button"
      className={clsx(
        "flex w-full cursor-pointer items-center gap-4 rounded-md bg-white p-4 preset-4-mobile",
        { "ring-3 ring-purple-600": isSelected },
      )}
      onClick={() => onAnswerSelect(answer)}
      aria-pressed={isSelected}
    >
      <span
        className={clsx(
          "rounded-md px-3.5 py-2.75",
          isSelected ? "bg-purple-600 text-white" : "bg-grey-50 text-grey-500",
        )}
      >
        {label}
      </span>
      <span className="text-left text-blue-900">{answer}</span>
    </button>
  );
}
