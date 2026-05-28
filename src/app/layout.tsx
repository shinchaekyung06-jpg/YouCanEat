import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "You Can Eat!",
  description: "Find Bitgaram-dong restaurants based on your allergy information."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
