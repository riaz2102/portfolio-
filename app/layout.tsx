import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Responsive from "@/Components/helper/Home/Navbar/Responsive";
import Footer from "@/Components/helper/Home/Footer/Footer";

const font=Inter({
  weight:['100','200','300' ,'400' ,'500' ,'600' ,'700','800','900'],
  subsets:['latin'],
})

export const metadata: Metadata = {
  title: "Nur Hossain Riaz |",
  description: "A Portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.className} antialiased bg-[#29295f]`}
      > <Responsive></Responsive>
        {children}
        <Footer/>
       
      </body>
    </html>
  );
}
