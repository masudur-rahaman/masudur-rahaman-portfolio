import "./globals.css";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothWrapper from "@/components/SmoothWrapper";
import PageTransition from "@/components/PageTransition";
import LoadingProvider from "@/components/LoadingProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import ThemeProvider from "@/context/ThemeContext";

export const metadata = {
  title: "Masudur Rahaman",
  description: "Full Stack Developer & Backend Specialist Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Inter:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>

      <body
        className="
          min-h-screen
          bg-white
          dark:bg-[#020617]
          text-gray-900
          dark:text-white
          transition-colors
          duration-500
          overflow-x-hidden
          font-sans
        "
      >
        <ThemeProvider>
          <LanguageProvider>
            <LoadingProvider>
              <SmoothWrapper>

                <Cursor />
                <Navbar />

                <div className="pt-[120px] md:pt-[140px]">
                  <PageTransition>
                    {children}
                  </PageTransition>
                </div>

                <Footer />

              </SmoothWrapper>
            </LoadingProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
