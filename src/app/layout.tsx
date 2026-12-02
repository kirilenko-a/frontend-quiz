import "./globals.css";
import { rubik } from "./ui/fonts";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full ">
      <body
        className={`${rubik.className} min-h-full flex flex-col antialiased bg-grey-50 bg-[url('/assets/images/pattern-background-mobile-light.svg')] bg-no-repeat bg-contain`}
      >
        {children}
      </body>
    </html>
  );
}
