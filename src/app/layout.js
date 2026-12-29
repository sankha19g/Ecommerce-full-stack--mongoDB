import Navbar from "./components/navbar";
import Footer from "./components/footer";
import "./globals.css";
import { CartProvider } from "./context/CartContext";

export const metadata = {
  title: "Shopping Zone",
  description: "Ecommerce store built with Next.js and MongoDB",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}