"use client"

import { useCartStore } from "../store/cart.store"
import { buildWhatsAppMessage } from "../lib/whatsapp"

type Props = {
    open: boolean
    onClose: () => void
}

export default function CartDrawer({ open, onClose }: Props) {
    const items = useCartStore(state => state.items)
    const total = useCartStore(state => state.total)
    const clear = useCartStore(state => state.clear)

    if (!open) return null

    const sendToWhatsApp = () => {
        const message = buildWhatsAppMessage(items, total())
        const phone = "573138179248" // ⚠️ número del restaurante

        window.location.href = `https://wa.me/${phone}?text=${message}`

        clear()
    }

    return (
        <div className="fixed inset-0 bg-black/40 z-50">
            <div className="absolute right-0 top-0 h-full w-80 bg-white p-4">
                <h2 className="text-xl font-bold mb-4">
                    🛒 Tu pedido
                </h2>

                <div className="space-y-2">
                    {items.map(item => (
                        <div key={item.id} className="flex justify-between">
                            <span>
                                {item.name} x{item.quantity}
                            </span>
                            <span>
                                ${item.price * item.quantity}
                            </span>
                        </div>
                    ))}
                </div>

                <p className="mt-4 font-bold">
                    Total: ${total()}
                </p>

                <button
                    className="mt-4 w-full bg-green-600 text-white py-2 rounded"
                    onClick={sendToWhatsApp}
                >
                    Enviar pedido por WhatsApp
                </button>

                <button
                    className="mt-2 w-full border py-2 rounded"
                    onClick={onClose}
                >
                    Cerrar
                </button>
            </div>
        </div>
    )
}
