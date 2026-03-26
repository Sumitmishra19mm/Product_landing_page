import type { Metadata } from "next";
import {Poppins} from "next/font/google";
import "./globals.css";
import ResponsiveNav from "../../components/Home/Navbar/ResponsiveNav";
import Provider from "../../components/Hoc/Provider";
import Footer from "../../components/Home/Footer";

const font = Poppins({
  weight: ["100","200","300","400","500","600","700","800","900"],
  subsets:["latin"],
})

export const metadata: Metadata = {
  title: "Product Landing Page",
  description: "Product Landing Page using next js And TypeScript",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" suppressHydrationWarning
      className={`${font.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Provider>
        <ResponsiveNav />{children}
        <Footer />
        </Provider>
        </body>
    </html>
  );
}
