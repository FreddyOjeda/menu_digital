"use client"

import { useCartStore } from "../store/cart.store"

type Props = {
    onClick: () => void
}

export default function CartButton({ onClick }: Props) {
    const items = useCartStore(state => state.items)

    if (items.length === 0) return null

    return (
        <button
            onClick={onClick}
            className="fixed bottom-4 right-4 bg-black text-white px-4 py-3 rounded-full shadow-lg"
        >
            🛒 {items.length}
        </button>
    )
}
