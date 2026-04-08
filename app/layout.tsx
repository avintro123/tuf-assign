import { CalendarProvider } from "@/context/CalendatContext";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
        <CalendarProvider>{children}</CalendarProvider>
      </body>
    </html>
  );
}
