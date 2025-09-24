"use client"
import React from 'react'
import { Button } from '../ui/button'
import { toast } from 'sonner'
import { useWishlist } from '@/context/WishlistContext'
import { removeWiahlistItem } from '@/apis/removeWishlistItem.api'


interface DeleteFromWishlistBtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  productId: string;
}

export default function DeleteFromWishlistBtn({ children, productId, ...props }: DeleteFromWishlistBtnProps) {

  const { getWishlistDetails } = useWishlist()


  async function removeProductFromWishlist(productId: string) {
    const res = await removeWiahlistItem(productId)
    if (res.success === true) {
      toast.success(res.message, { position: "top-center" })
      getWishlistDetails()
    } else {
      toast.error(res.message, { position: "top-center" })
    }
  }
  return (
    <Button {...props} onClick={() => { removeProductFromWishlist(productId) }}>{children}</Button>
  )
}






