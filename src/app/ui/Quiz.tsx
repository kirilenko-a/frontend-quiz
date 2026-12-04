export interface QuizProps {
  params: Promise<{ subject: string }>;
}

export async function Quiz({ params }: QuizProps) {
  const { subject } = await params;
  return <p>Quiz {subject}</p>;
}
