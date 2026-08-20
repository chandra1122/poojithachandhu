import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.poojithachandhu.com"),
  title: {
    default: "Poojitha Chandhu",
    template: "%s | Poojitha Chandhu",
  },
  description:
    "Personal website of Poojitha Chandhu featuring events, celebrations, and special moments.",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  other: {
    "google-site-verification": "p4FqF2dDp5U8qxMUwS0Y-a-DzSern1v5ZRre-DTDmQo",
  },
  openGraph: {
    title: "Poojitha Chandhu",
    description:
      "Personal website of Poojitha Chandhu featuring events, celebrations, and special moments.",
    type: "website",
    siteName: "Poojitha Chandhu",
    images: [
      {
        url: "https://www.poojithachandhu.com/shareimage_poojithachandhu.png",
        width: 1200,
        height: 630,
        alt: "Poojitha Chandhu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Poojitha Chandhu",
    description:
      "Personal website of Poojitha Chandhu featuring events, celebrations, and special moments.",
    images: ["https://www.poojithachandhu.com/shareimage_poojithachandhu.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
