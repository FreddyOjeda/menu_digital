import { MenuItem } from "../lib/menu"
import { useCartStore } from "../store/cart.store"

type Props = {
    item: MenuItem
}

export default function ProductCard({ item }: Props) {
    const addItem = useCartStore(state => state.addItem)
    return (
        <div className="border rounded-lg p-4 shadow-sm">
            <h2 className="text-lg font-semibold">
                {item.name}
            </h2>

            <p className="text-sm text-gray-600">
                {item.description}
            </p>

            <p className="mt-2 font-bold">
                ${item.price}
            </p>

            <button
                onClick={() => addItem(item)}
                className="mt-3 w-full bg-black text-white py-2 rounded"
            >
                Agregar
            </button>
        </div>
    )
}
