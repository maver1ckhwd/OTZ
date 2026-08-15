import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BagProvider } from "@/context/BagContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import AuthModal from "@/components/AuthModal";
import CampaignsModal from "@/components/CampaignsModal";
import LeadPopup from "@/components/LeadPopup";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "OTZ | Discover & Book Advertising Spaces",
  description: "The premium media and advertising marketplace. Find and book premium billboards, digital screens, cinema spots, and radio slots instantly.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const storedTheme = localStorage.getItem('theme');
                  if (storedTheme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-gridwhite text-inkslate dark:bg-midnight dark:text-gridwhite transition-colors duration-200 font-sans">
        <ThemeProvider>
          <AuthProvider>
            <BagProvider>
              {children}
            </BagProvider>
            <AuthModal />
            <CampaignsModal />
            <LeadPopup />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
