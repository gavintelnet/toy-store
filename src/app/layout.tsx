import Footer from "@/layout/footer";
import Header from "@/layout/header";
import TopBar from "@/layout/topBar";
import "@/styles/style.scss";
import { Baloo_2 } from "next/font/google";
import "./globals.css";
import MenuFooter from "@/layout/menuFooter";

const baloo = Baloo_2({
  weight: ["400", "500", "600", "700"], // tuỳ theo nhu cầu
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`
          ${baloo.className}
          antialiased
          h-full
          flex
          flex-col
        `}
      >
        {/* Header at top */}
        <TopBar />
        <Header />

        {/* Main content fills remaining space */}
        <main className="flex-grow">{children}</main>

        {/* Sticky footer at bottom */}
        <MenuFooter />
        <Footer />
      </body>
    </html>
  );
}
