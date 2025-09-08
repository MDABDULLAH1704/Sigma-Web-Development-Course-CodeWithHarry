// This is admin layout.js Page
import { Inter } from "next/font/google";

export const metadata = {
    title: "Admin: Facebook - connect with friends and the world around you",
    description: "Admin Page: Facebook is a social utility that connects people with friends and others who work, study and live around them.",
};

export default function AdminLayout({ children }) {
    return (
        <>
            {/* If you want to show a particular components in all pages then you can add in layouts.js */}
            <span>Admin Navbar</span>
            {children}
        </>
    );
}
