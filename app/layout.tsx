
import "./globals.css";
import Link from "next/link";
import { CartProvider } from "../components/cart-context";
import { FaShoppingCart } from "react-icons/fa";

export const metadata = {
  title: "Wlej&Lej Sklep",
  description: "Najlepsze pojemniki na sok i alkohol",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>
        <CartProvider>
          <nav className="flex items-center justify-between bg-neutral-800 p-4 shadow-md">
            <Link href="/" className="text-2xl font-bold">WLEJ&LEJ</Link>
            <Link href="/cart" className="flex items-center space-x-2">
              <FaShoppingCart />
              <span>Koszyk</span>
            </Link>
          </nav>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
