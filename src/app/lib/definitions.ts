export type Quizzes = {
  subject: Subject[];
};

export type Subject = {
  title: string;
  icon: string;
  questions: Question[];
};

export type Question = {
  question: string;
  options: string[];
  answer: string;
};
