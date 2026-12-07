import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";

interface OptionProps {
  href: string;
  icon: string;
  title: string;
}

export default function Option({ href, icon, title }: OptionProps) {
  return (
    <Link
      href={href}
      className="bg-white p-4 rounded-xl flex items-center gap-4"
    >
      <div
        className={clsx("p-1.5 rounded-md", {
          "bg-orange-50": title === "HTML",
          "bg-green-100": title === "CSS",
          "bg-blue-50": title === "JavaScript",
          "bg-purple-100": title === "Accessibility",
        })}
      >
        <Image src={icon} alt="" width={28} height={28}></Image>
      </div>
      <p className="preset-4-mobile text-blue-900">{title}</p>
    </Link>
  );
}
