"use client";

import clsx from "clsx";
import ThemeToggler from "./ThemeToggler";

interface HeaderProps {
  children?: React.ReactNode;
}

export default function Header({ children }: HeaderProps) {
  return (
    <header
      className={clsx(
        "flex items-center",
        children ? "justify-between py-4" : "justify-end py-6.5",
      )}
    >
      {children}
      <ThemeToggler />
    </header>
  );
}
