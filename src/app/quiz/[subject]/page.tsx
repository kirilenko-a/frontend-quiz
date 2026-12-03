interface QuizProps {
  params: Promise<{ subject: string }>;
}

export default async function Quiz({ params }: QuizProps) {
  const { subject } = await params;
  return <div>Quiz {subject}</div>;
}
