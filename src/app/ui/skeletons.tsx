// Loading animation
const shimmer =
  "before:absolute overflow-hidden before:inset-0 before:animate-shimmer before:bg-linear-to-r before:from-transparent before:via-white/60 before:to-transparent";

export function QuestionInfoSkeleton() {
  return (
    <div className="mt-8 flex flex-col gap-4">
      <p
        className={`${shimmer} relative h-5.25 rounded-2xl bg-grey-200 shadow-lg`}
      ></p>
      <p
        className={`${shimmer} relative h-6 rounded-2xl bg-grey-200 shadow-lg`}
      ></p>
    </div>
  );
}

export function ProgressBarSkeleton() {
  return (
    <div
      className={`${shimmer} relative h-4 rounded-2xl bg-grey-200 shadow-lg`}
    ></div>
  );
}

export function AnswerSkeleton() {
  return (
    <div
      className={`${shimmer} relative h-18 rounded-2xl bg-grey-200 shadow-lg`}
    ></div>
  );
}

export function AnswersListSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <AnswerSkeleton />
      <AnswerSkeleton />
      <AnswerSkeleton />
      <AnswerSkeleton />
    </div>
  );
}

export function SubmitButtonSkeleton() {
  return (
    <div
      className={`${shimmer} relative h-14 rounded-2xl bg-grey-200 shadow-lg`}
    ></div>
  );
}

export default function QuizContentSkeleton() {
  return (
    <main className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <QuestionInfoSkeleton />
        <ProgressBarSkeleton />
      </div>

      <div className="flex flex-col gap-4">
        <AnswersListSkeleton />

        <SubmitButtonSkeleton />
      </div>
    </main>
  );
}
