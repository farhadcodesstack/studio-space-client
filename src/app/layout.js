
import Footer from "@/Components/layout/Footer";
import "./globals.css";





import { Toaster } from "sonner";
import Navbar from "@/Components/layout/Navber";
import ThemeProvider from "@/Components/layout/ThemeProvider";

export const metadata = {
  title: "StudioSpace | Find Your Creative Space",
  description:
    "Discover and book photography studios, podcast rooms, music suites and creative workspaces.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
        <ThemeProvider>
          <Navbar />

          <main>{children}</main>

          <Footer />

          <Toaster
            position="top-right"
            richColors
            closeButton
          />
        </ThemeProvider>
      </body>
    </html>
  );
}

