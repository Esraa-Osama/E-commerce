import { IWishlistResponse } from "./wishlistDetails.interface"

export interface IWishlistContext {
    wishlistDetails: IWishlistResponse | null
    setWishlistDetails: React.Dispatch<React.SetStateAction<IWishlistResponse | null>>
    getWishlistDetails: () => Promise<void>
}