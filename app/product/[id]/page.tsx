
"use client";
import { useParams } from "next/navigation";
import { useCart } from "../../../components/cart-context";
import { Button } from "../../../components/ui/button";

const products = [
  { id: 1, name: "Wlej&Lej Cyberpunk Edition", price: 499, img: "/images/cyberpunk.png", capacity: "5L", material: "Metal + Neon", description: "Styl futurystyczny, idealny na imprezy w klimacie cyberpunk." },
  { id: 2, name: "Wlej&Lej Średniowieczne", price: 399, img: "/images/medieval.png", capacity: "10L", material: "Drewno dębowe", description: "Rustykalny beczułkowy styl, świetny do karczm i pubów." },
  { id: 3, name: "Wlej&Lej Retro Amber", price: 449, img: "/images/retro.png", capacity: "7L", material: "Szkło barwione", description: "Styl retro, eleganckie szkło w kolorze bursztynowym." },
  { id: 4, name: "Wlej&Lej Post-Apo", price: 429, img: "/images/postapo.png", capacity: "8L", material: "Metal z odzysku", description: "Klimat postapokaliptyczny – przetrwa każdą imprezę." },
  { id: 5, name: "Wlej&Lej Wiedźmin Edition", price: 549, img: "/images/witcher.png", capacity: "12L", material: "Drewno + stal", description: "Limitowana edycja inspirowana Wiedźminem 3." }
];

export default function ProductPage() {
  const params = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id.toString() === params.id);

  if (!product) return <p>Nie znaleziono produktu.</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
      <img src={product.img} alt={product.name} className="w-64 h-64 object-cover mb-4" />
      <p className="mb-2">Cena: {product.price} PLN</p>
      <p className="mb-2">Pojemność: {product.capacity}</p>
      <p className="mb-2">Materiał: {product.material}</p>
      <p className="mb-4 text-neutral-300">{product.description}</p>
      <Button className="bg-green-600 hover:bg-green-700" onClick={() => addToCart(product)}>Dodaj do koszyka</Button>
    </div>
  );
}
