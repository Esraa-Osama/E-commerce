"use client"
import React, { useTransition } from 'react'
import { Button } from '../ui/button'
import { addToWishlist } from '@/apis/addToWishlist.api'
import { toast } from 'sonner'
import { useWishlist } from '@/context/WishlistContext'
import { LoaderCircle } from 'lucide-react'

interface AddToWishlistBtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  productId: string;
}
export default function AddToWishlistBtn({ children, productId, ...props }: AddToWishlistBtnProps) {

  const { getWishlistDetails } = useWishlist()
  const [isPending, startTransition] = useTransition()


  async function addProductToWishlist(productId: string) {
    startTransition(async () => {
      const res = await addToWishlist(productId)
      if (res.success === true) {
        toast.success(res.message, { position: "top-center" })
        getWishlistDetails()
      } else {
        toast.error(res.message, { position: "top-center" })
      }
    })
  }
  return (
    <Button disabled={isPending} {...props} onClick={() => { addProductToWishlist(productId) }}>{isPending ? <LoaderCircle className='animate-spin text-black dark:text-white' /> : children}</Button>
  )
}






