"use client"
import React, { useTransition } from 'react'
import { Button } from '../ui/button'
import { addToCart } from '@/apis/addToCart.api'
import { useCart } from '@/context/CartContext'
import { toast } from 'sonner'
import { LoaderCircle } from 'lucide-react'

interface AddToCartBtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  productId: string;
}

export default function AddToCartBtn({ children, productId, ...props }: AddToCartBtnProps) {

    const { getCartDetails } = useCart()
    const [isPending, startTransition] = useTransition()

    async function addProductToCart(productId: string) {
        startTransition(async () => {
            const res = await addToCart(productId)
            if (res.success === true) {
                toast.success(res.message, { position: "top-center" })
                getCartDetails()
            } else {
                toast.error(res.message, { position: "top-center" })
            }
        })
    }
    return (
        <Button disabled={isPending} {...props} onClick={() => { addProductToCart(productId) }}>{isPending ? <LoaderCircle className='animate-spin' /> : children}</Button>

    )
}