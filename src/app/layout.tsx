import "./globals.css";
import { rubik } from "./ui/fonts";
import HeaderWrapper from "@/app/ui/components/HeaderWrapper";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${rubik.className} flex min-h-full flex-col bg-grey-50 bg-[url('/assets/images/pattern-background-mobile-light.svg')] bg-contain bg-no-repeat px-6 antialiased`}
      >
        <HeaderWrapper />
        {children}
      </body>
    </html>
  );
}
