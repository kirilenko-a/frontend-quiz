import "./globals.css";
import { rubik } from "./ui/fonts";
import Header from "./ui/Header";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full ">
      <body
        className={`${rubik.className} min-h-full flex flex-col px-6 antialiased bg-grey-50 bg-[url('/assets/images/pattern-background-mobile-light.svg')] bg-no-repeat bg-contain`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
