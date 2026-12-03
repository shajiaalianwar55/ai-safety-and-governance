import type { Metadata } from "next";
import "./campus.css";

export const metadata: Metadata = {
  title: "CampusKit — Game Night",
  description: "Request a Hostel Game Night Kit for your group at GIKI.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
