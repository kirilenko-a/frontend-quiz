interface AnswerProps {
  variant: string;
  answer: string;
}

export default function Answer({ variant, answer }: AnswerProps) {
  return (
    <button
      type="button"
      className="flex items-center gap-4 rounded-md bg-white p-4 preset-4-mobile"
    >
      <div className="rounded-md bg-grey-50 px-3.5 py-2.75 text-grey-500">
        {variant}
      </div>
      <p className="text-blue-900">{answer}</p>
    </button>
  );
}
