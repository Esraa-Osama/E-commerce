import { getUserWishlist } from '@/apis/wishlist.api'
import { IWishlistContext } from '@/interfaces/wishlistContext.interface'
import { IWishlistResponse } from '@/interfaces/wishlistDetails.interface'
import React, { createContext, useContext, useEffect, useState } from 'react'



const WishlistContext = createContext<IWishlistContext | null>(null)

export default function WishlistContextProvider({ children }: { children: React.ReactNode }) {
  const [wishlistDetails, setWishlistDetails] = useState<IWishlistResponse | null>(null)


  async function getWishlistDetails() {
    const { data }: { data: IWishlistResponse } = await getUserWishlist()
    setWishlistDetails(data)
  }


  useEffect(() => {
    getWishlistDetails()
  }, [])

  return (
    <WishlistContext.Provider value={{ wishlistDetails, setWishlistDetails, getWishlistDetails }}>
      {children}
    </WishlistContext.Provider>
  )
}




export function useWishlist() {
  const wishlistContext = useContext(WishlistContext)

  if (!wishlistContext) {
    throw new Error("useWishlist must be used within a WishlistContextProvider");
  }
  return wishlistContext
}
