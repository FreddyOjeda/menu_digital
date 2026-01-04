"use client"

import { useState } from "react"
import ProductCard from "@/src/components/ProductCard"
import CartButton from "@/src/components/CartButton"
import CartDrawer from "@/src/components/CartDrawer"
import { menu } from "@/src/lib/menu"

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        🍔 Menú del Restaurante
      </h1>

      <div className="grid gap-4">
        {menu.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>

      <CartButton onClick={() => setCartOpen(true)} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </main>
  )
}
