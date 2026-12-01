import "./globals.css";
import { rubik } from "./ui/fonts";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full ">
      <body
        className={`${rubik.className} min-h-full flex flex-col antialiased bg-grey-50`}
      >
        {children}
      </body>
    </html>
  );
}
