"use client"
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { ShoppingCart, Star, Trash2 } from 'lucide-react'
import { IProduct } from '@/interfaces/products.interface'
import Link from 'next/link'
import { getUserToken } from '@/lib/server-utils'
import DeleteFromWishlistBtn from '../products/DeleteFromWishlistBtn'
import AddToCartBtn from '../products/AddToCartBtn'

export default function WishlistItem({ product }: { product: IProduct }) {
    const [token, setToken] = useState<object | null>(null)

    useEffect(() => {
        async function getToken() {
            const token = await getUserToken() ?? null
            setToken(token)
        }

        getToken()
    }, [])

    return (
        <div>
            <picture className="relative group">
                <Link href={`/products/${product._id}`}>
                    <Image
                        src={product.imageCover}
                        alt={product.title}
                        width={270}
                        height={250}
                        className="w-full h-[15.625rem] object-contain bg-gray-100 mb-4"
                        loading="lazy"
                    />
                </Link>

                {!!token && (
                    <DeleteFromWishlistBtn
                        className="absolute top-2 right-2 bg-white rounded-full w-9 h-9 cursor-pointer group/item hover:bg-red-600 dark:bg-black dark:hover:bg-red-600"
                        productId={product._id}
                    >
                        <Trash2 className="stroke-black size-5 group-hover/item:stroke-white dark:stroke-white dark:group-hover/item:stroke-white" />
                    </DeleteFromWishlistBtn>
                )}

                <AddToCartBtn
                    productId={product._id}
                    disabled={!token}
                    className={`bg-teal-500 dark:hover:bg-zinc-500 text-white w-full absolute bottom-0 rounded-0 translate-y-full invisible group-hover:translate-y-0 group-hover:visible ${!token ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                >
                    <ShoppingCart className="stroke-white size-5" />
                    Add To Cart
                </AddToCartBtn>
            </picture>

            <h3 className='font-medium mb-2 line-clamp-1'>
                <Link href={`/products/${product._id}`}>
                    {product.title}
                </Link>
            </h3>
            <div className="flex items-center gap-x-4">
                <span className='font-medium text-red-500'>{product.price} EGP</span>
                <div className='flex items-center gap-x-1'>
                    <Star className='text-yellow-400 fill-yellow-400' />
                    <span className='text-sm font-semibold text-gray-500'>
                        ({product.ratingsQuantity})
                    </span>
                </div>
            </div>
        </div>
    )
}



