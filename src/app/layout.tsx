import type { Metadata } from "next";

import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Voxa - AI Communication Coach",
  description: "Your personal AI communication coach. Practice, analyze, and become the communicator people remember.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
