import data from "@/app/lib/data.json";
import Option from "@/app/ui/components/Option";

export default function OptionsList() {
  return (
    <ul className="flex flex-col gap-4">
      {data.quizzes.map(({ title, icon }) => (
        <li key={title}>
          <Option
            title={title}
            icon={icon}
            href={`/quiz/${title.toLowerCase()}`}
          />
        </li>
      ))}
    </ul>
  );
}
