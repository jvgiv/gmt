// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollEffects from "./ScrollEffects";
import { bebas, barlow } from './fonts'
import Header from "@/app/components/ui/Header";
import { CartProvider } from '@/app/components/cart/CartProvider';
import Socials from "@/app/components/ui/Socials";
import Footer from "@/app/components/ui/Footer";
import Snowfall from "@/app/components/ui/Snowfall";
import { SNOW_ENABLED } from "@/data/siteSettings";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata = {
  // Each page sets its own title (e.g. "Events | Greatest Media Team"). Distinct
  // titles let screen readers announce when the visitor moves to a new page.
  title: {
    default: "Greatest Media Team",
    template: "%s | Greatest Media Team",
  },
  description: "Your home for all things disc golf",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebas.variable} ${barlow.variable}`}>
      <body className={`${bebas.variable} ${barlow.variable}`}>
        <CartProvider>
          <a href="#main-content" className="skip-link">Skip to main content</a>
          <ScrollEffects />
          {SNOW_ENABLED && <Snowfall />}
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Socials />
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
