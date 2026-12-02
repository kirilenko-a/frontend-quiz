"use client";

import Image from "next/image";
import { useState } from "react";
import clsx from "clsx";

export default function ThemeToggler() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleClick = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="flex items-center gap-2">
      <Image
        src={"/assets/images/icon-sun-dark.svg"}
        alt=""
        loading="eager"
        width={14}
        height={14}
      ></Image>
      <button
        type="button"
        className={clsx(
          "w-8 h-5 bg-purple-600 rounded-4xl p-1 cursor-pointer flex",
          isDarkMode && "justify-end",
        )}
        aria-pressed={isDarkMode}
        aria-label="Dark mode"
        onClick={handleClick}
      >
        <div className="size-3 rounded-full bg-white"></div>
      </button>
      <Image
        src={"/assets/images/icon-moon-dark.svg"}
        alt=""
        width={14}
        height={14}
      ></Image>
    </div>
  );
}
