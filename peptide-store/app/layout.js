import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { CartProvider } from "@/components/CartContext";
import "./globals.css";

export const metadata = {
  title: "[Store Name] — Research Peptides",
  description:
    "Catalogued research peptides with independent Certificate of Analysis on every batch. Laboratory and research use only.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body
        className="bg-white"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      >
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ChatWidget />
        </CartProvider>
      </body>
    </html>
  );
}