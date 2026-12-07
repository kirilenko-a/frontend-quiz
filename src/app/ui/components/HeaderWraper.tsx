"use client";

import { useParams } from "next/navigation";
import Header from "./Header";
import data from "@/app/lib/data.json";
import SubjectTitle from "./SubjectTitle";

export default function HeaderWrapper() {
  const params = useParams<{ subject: string }>();

  const subject = data.quizzes.find(
    (subject) => subject.title.toLowerCase() === params.subject,
  );

  if (!subject) {
    return <Header />;
  }

  return (
    <Header>
      <SubjectTitle title={subject.title} src={subject.icon} />
    </Header>
  );
}
