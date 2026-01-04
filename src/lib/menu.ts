export type MenuItem = {
    id: number
    name: string
    description: string
    price: number
    image: string
}

export const menu: MenuItem[] = [
    {
        id: 1,
        name: "Hamburguesa Clásica",
        description: "Carne 100% res, queso y pan artesanal",
        price: 18000,
        image: "/burger.jpg"
    },
    {
        id: 2,
        name: "Pizza Pepperoni",
        description: "Queso mozzarella y pepperoni",
        price: 25000,
        image: "/pizza.jpg"
    }
]
