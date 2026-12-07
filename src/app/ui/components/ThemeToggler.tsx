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
        width={16}
        height={16}
      ></Image>
      <button
        type="button"
        className={clsx(
          "flex h-5 w-8 cursor-pointer rounded-4xl bg-purple-600 p-1",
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
        width={16}
        height={16}
      ></Image>
    </div>
  );
}
