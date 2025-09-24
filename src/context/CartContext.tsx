import { getUserCart } from '@/apis/cart.api';
import { ICartContext } from '@/interfaces/cartContext.interface';
import { ICartResponse } from '@/interfaces/cartDetials.interface';
import { createContext, useContext, useEffect, useState } from 'react'


const CartContext = createContext<ICartContext | null>(null)

export default function CartContextProvider({ children }: { children: React.ReactNode }) {

    const [cartDetails, setCartDetails] = useState<ICartResponse | null>(null)

    async function getCartDetails() {
        const { data }: { data: ICartResponse } = await getUserCart()
        setCartDetails(data)
    }

    useEffect(() => {
        getCartDetails()
    }, [])

    return (
        <CartContext.Provider value={{ cartDetails, setCartDetails, getCartDetails }}>
            {children}
        </CartContext.Provider>
    )
}



export function useCart() {
    const cartConext = useContext(CartContext)

    if (!cartConext) {
        throw new Error("useCart must be used within a CartContextProvider");
    }
    return cartConext
}