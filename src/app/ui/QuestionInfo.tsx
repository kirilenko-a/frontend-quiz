interface QuestionInfoProps {
  current: number;
  amount: number;
  question: string;
}
export default function QuestionInfo({
  current,
  amount,
  question,
}: QuestionInfoProps) {
  return (
    <div className="flex flex-col gap-4">
      <p className="preset-5-mobile text-grey-500">
        Question {current} of {amount}
      </p>
      <p className="preset-3-mobile text-blue-900">{question}</p>
    </div>
  );
}
