import { ICartResponse } from "./cartDetials.interface";

export interface ICartContext {
    cartDetails: ICartResponse | null
    setCartDetails: React.Dispatch<React.SetStateAction<ICartResponse | null>>
    getCartDetails: () => Promise<void>
}