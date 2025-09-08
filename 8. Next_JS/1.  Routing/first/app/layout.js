// TOPIC:- Introduction to Next.Js & File Based Routing

// Website Link :- https://nextjs.org/docs/getting-started/installation
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/component/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "First NextJs App",
  description: "This is first NextJs app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
