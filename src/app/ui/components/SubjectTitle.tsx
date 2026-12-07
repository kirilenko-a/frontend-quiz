import clsx from "clsx";
import Image from "next/image";

interface SubjectTitleProps {
  src: string;
  title: string;
}

export default function SubjectTitle({ src, title }: SubjectTitleProps) {
  return (
    <div className="flex items-center gap-4">
      <div
        className={clsx("rounded-sm p-1.5", {
          "bg-orange-50": title === "HTML",
          "bg-green-100": title === "CSS",
          "bg-blue-50": title === "JavaScript",
          "bg-purple-100": title === "Accessibility",
        })}
      >
        <Image src={src} alt="" width={28} height={28}></Image>
      </div>
      <p className="preset-4-mobile text-blue-900">{title}</p>
    </div>
  );
}
