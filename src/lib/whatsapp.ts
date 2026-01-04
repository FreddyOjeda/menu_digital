import { CartItem } from "../store/cart.store";

export function buildWhatsAppMessage(
    items: CartItem[],
    total: number
) {
    const lines = items.map(
        (item) =>
            `- ${item.quantity} x ${item.name} — $${(
                item.price * item.quantity
            ).toLocaleString()}`
    );

    return `
        *NUEVO PEDIDO DESDE MENÚ DIGITAL*

        Pedido realizado desde el catálogo online.

        Detalle del pedido:
        ${lines.join("\n")}

        TOTAL: $${total.toLocaleString()}
        `.trim();
}

export function openWhatsApp(phone: string, message: string) {
    const encoded = encodeURIComponent(message);
    window.open(
        `https://wa.me/${phone}?text=${encoded}`,
        "_blank"
    );
}
