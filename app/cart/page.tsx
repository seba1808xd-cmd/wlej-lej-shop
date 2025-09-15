
"use client";
import { useCart } from "../../components/cart-context";

export default function CartPage() {
  const { cart } = useCart();
  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Twój koszyk</h1>
      {cart.length === 0 ? (
        <p>Koszyk jest pusty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((p, i) => (
            <div key={i} className="flex items-center justify-between bg-neutral-800 p-4 rounded-lg">
              <span>{p.name}</span>
              <span>{p.price} PLN</span>
            </div>
          ))}
          <div className="text-right font-bold text-xl">Razem: {total} PLN</div>
        </div>
      )}
    </div>
  );
}
