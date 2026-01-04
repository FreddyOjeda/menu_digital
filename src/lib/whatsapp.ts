import { CartItem } from "../store/cart.store"

export function buildWhatsAppMessage(items: CartItem[], total: number) {
    let message = "🧾 NUEVO PEDIDO\n\n"

    items.forEach(item => {
        message += `🍽️ ${item.name} x${item.quantity}\n`
    })

    message += `\n💰 Total: $${total}`

    return encodeURIComponent(message)
}
