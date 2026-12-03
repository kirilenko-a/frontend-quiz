import data from "@/app/lib/data.json";
import Option from "@/app/ui/Option";

export default function OptionsList() {
  return (
    <ul className="flex flex-col gap-4">
      {data.quizzes.map((subject) => (
        <li key={subject.title}>
          <Option title={subject.title} icon={subject.icon} href="/html" />
        </li>
      ))}
    </ul>
  );
}
