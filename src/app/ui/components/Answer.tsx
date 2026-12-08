interface AnswerProps {
  label: string;
  answer: string;
}

export default function Answer({ label, answer }: AnswerProps) {
  return (
    <button
      type="button"
      className="flex w-full cursor-pointer items-center gap-4 rounded-md bg-white p-4 preset-4-mobile"
    >
      <span className="rounded-md bg-grey-50 px-3.5 py-2.75 text-grey-500">
        {label}
      </span>
      <span className="text-left text-blue-900">{answer}</span>
    </button>
  );
}
