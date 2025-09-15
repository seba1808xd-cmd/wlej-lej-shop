
"use client";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { useCart } from "../components/cart-context";

const products = [
  { id: 1, name: "Wlej&Lej Cyberpunk Edition", price: 499, img: "/images/cyberpunk.png", capacity: "5L", material: "Metal + Neon", description: "Styl futurystyczny, idealny na imprezy w klimacie cyberpunk." },
  { id: 2, name: "Wlej&Lej Średniowieczne", price: 399, img: "/images/medieval.png", capacity: "10L", material: "Drewno dębowe", description: "Rustykalny beczułkowy styl, świetny do karczm i pubów." },
  { id: 3, name: "Wlej&Lej Retro Amber", price: 449, img: "/images/retro.png", capacity: "7L", material: "Szkło barwione", description: "Styl retro, eleganckie szkło w kolorze bursztynowym." },
  { id: 4, name: "Wlej&Lej Post-Apo", price: 429, img: "/images/postapo.png", capacity: "8L", material: "Metal z odzysku", description: "Klimat postapokaliptyczny – przetrwa każdą imprezę." },
  { id: 5, name: "Wlej&Lej Wiedźmin Edition", price: 549, img: "/images/witcher.png", capacity: "12L", material: "Drewno + stal", description: "Limitowana edycja inspirowana Wiedźminem 3." }
];

export default function StorePage() {
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen p-8">
      <header className="text-center py-12">
        <h1 className="text-5xl font-bold mb-2">WLEJ&LEJ Sklep</h1>
        <p className="text-neutral-400">Pojemniki na alkohol i sok – unikalne edycje kolekcjonerskie.</p>
      </header>

      <section>
        <h2 className="text-3xl font-bold mb-6">Nasze produkty</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <Card key={p.id} className="bg-neutral-800 rounded-2xl shadow-lg overflow-hidden">
              <CardHeader>
                <CardTitle>{p.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <img src={p.img} alt={p.name} className="rounded-lg mb-4 w-32 h-32 object-cover" />
                <p className="text-xl font-semibold mb-2">{p.price} PLN</p>
                <div className="flex space-x-2">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={() => addToCart(p)}>Dodaj do koszyka</Button>
                  <Link href={`/product/${p.id}`} className="flex-1">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">Szczegóły</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
	        <section className="p-8 bg-neutral-800 mt-12 rounded-2xl">
        <h2 className="text-3xl font-bold mb-6">O nas</h2>
        <p className="text-neutral-300 max-w-3xl mx-auto">
          WLEJ&LEJ to marka stworzona z myślą o wszystkich, którzy chcą łączyć wyjątkowy design
          z praktycznością. Nasze pojemniki powstają w limitowanych edycjach inspirowanych
          różnymi epokami i stylami – od średniowiecza, przez post-apo, po cyberpunk.
        </p>
      </section>
	  
	  
	  
		

      <section className="p-8 mt-12">
        <h2 className="text-3xl font-bold mb-6">Opinie klientów</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-neutral-800 p-6 rounded-2xl shadow-md">
				<h3 className="font-bold">Adrian Szczypior.</h3>
			<p className="italic text-neutral-300 mb-4">
			„Dałbym 5 gwiazek ale nie mogę się kulik nie pozwala mi się zadawać z wami.”
		</p>
		<p className="text-yellow-400">★★★☆☆</p>
		</div>
		  
		  <div className="bg-neutral-800 p-6 rounded-2xl shadow-md">
            <h3 className="font-bold">Anna K.</h3>
            <p className="italic text-neutral-300 mb-4">
              „Świetna jakość! Cyberpunk Edition robi furorę na każdej imprezie.”
            </p>
            <p className="text-yellow-400">★★★★★</p>
          </div>
          <div className="bg-neutral-800 p-6 rounded-2xl shadow-md">
            <h3 className="font-bold">Michał P.</h3>
            <p className="italic text-neutral-300 mb-4">
              „Post-Apo wygląda jakby przeżył 200 lat – idealny klimat do mojego baru.”
            </p>
            <p className="text-yellow-400">★★★★☆</p>
          </div>
          <div className="bg-neutral-800 p-6 rounded-2xl shadow-md">
            <h3 className="font-bold">Kasia W.</h3>
            <p className="italic text-neutral-300 mb-4">
              „Wiedźmin Edition to must-have dla fanów. Polecam!”
            </p>
            <p className="text-yellow-400">★★★★★</p>
          </div>
        </div>
      </section>

    </div>
  );
}
