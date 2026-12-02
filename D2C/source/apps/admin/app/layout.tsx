// Root layout: page title and global styles.
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "LadyOra Admin" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
