import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { CartProvider } from "@/context/CartContext";
import StoreShell from "@/components/StoreShell";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hamro Jersey Co. | Premium Football Jerseys in Nepal",
  description:
    "Nepal's premier destination for authentic football jerseys. FC Barcelona, Real Madrid, PSG, Arsenal, Manchester United, Manchester City & Retro Classics. Pay with eSewa.",
  keywords: [
    "football jerseys Nepal",
    "buy jerseys Kathmandu",
    "Barcelona kit Nepal",
    "Real Madrid jersey",
    "retro football kits",
    "Hamro Jersey Co",
    "eSewa payment",
  ],
  openGraph: {
    title: "Hamro Jersey Co. | Wear Your Club. Wear Your Pride.",
    description: "Premium football jerseys delivered across Nepal. eSewa accepted.",
    type: "website",
    locale: "en_US",
    siteName: "Hamro Jersey Co.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body>
        <ThemeProvider>
          <CartProvider>
            <StoreShell>{children}</StoreShell>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

