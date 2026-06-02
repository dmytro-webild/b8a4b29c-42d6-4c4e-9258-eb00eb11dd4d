import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Indenim | Modern Fashion & Lifestyle Store in Tashkent & Termez',
  description: 'Discover curated clothing collections and lifestyle products at Indenim. Shop in-store in Tashkent and Termez or explore our latest styles online.',
  openGraph: {
    "title": "Indenim | Modern Fashion & Lifestyle Store",
    "description": "Discover curated clothing collections and lifestyle products at Indenim. Shop in-store in Tashkent and Termez or explore our latest styles online.",
    "url": "https://www.indenim.com",
    "siteName": "Indenim",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/modern-caucasian-ladies-their-20s-wear-shirts-pants-posing-while-sitting-studio-pink-background-elegant-style-fashion-trends_197531-31991.jpg",
        "alt": "Modern fashion store interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Indenim | Modern Fashion & Lifestyle Store",
    "description": "Discover curated clothing collections and lifestyle products at Indenim. Shop in-store in Tashkent and Termez or explore our latest styles online.",
    "images": [
      "http://img.b2bpic.net/free-photo/modern-caucasian-ladies-their-20s-wear-shirts-pants-posing-while-sitting-studio-pink-background-elegant-style-fashion-trends_197531-31991.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
