import { Inter } from "next/font/google";
import "./globals.css";
// Here you will import Components
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Facebook - connect with friends and the world around you",
  description: "Facebook is a social utility that connects people with friends and others who work, study and live around them.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* If you want to show a particular components in all pages then you can add in layouts.js */}
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
