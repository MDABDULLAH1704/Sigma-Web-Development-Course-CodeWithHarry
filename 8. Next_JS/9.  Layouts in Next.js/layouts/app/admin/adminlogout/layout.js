// This is admin admin-logout layout.js Page

import { Inter } from "next/font/google";
// Here you will import Components 
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "Logout",
    description: "Admin Page: Facebook is a social utility that connects people with friends and others who work, study and live around them.",
};

export default function AdminLayout({ children }) {
    return (
        <>
            {/* If you want to show a particular components in all pages then you can add in layouts.js */}
            <span>Logout Navbar</span>
            {children} 
        </>
    );
}
