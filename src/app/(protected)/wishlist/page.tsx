"use client"
import { Button } from '@/components/ui/button'
import WishlistItem from '@/components/wishlist/WishlistItem'
import { useWishlist } from '@/context/WishlistContext'
import Link from 'next/link'
import React from 'react'

export default function WishlistPage() {

  const { wishlistDetails } = useWishlist()

  return (
    <>
      {(wishlistDetails?.count ?? 0) > 0 ? <section className='py-20'>
        <div className="container mx-auto">
          <h2 className='mb-5'>Wishlist({wishlistDetails && wishlistDetails?.count})</h2>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-15 mb-15'>
            {wishlistDetails && wishlistDetails.data.map((wishlistItem) => {
              return <WishlistItem key={wishlistItem._id} product={wishlistItem} />
            })}
          </div>
          <div>

          </div>
        </div>
      </section> : <section className='py-20'>
        <div className="container mx-auto">
          <h2 className='text-2xl font-semibold mb-5'>Your Wishlist Is Empty!</h2>
          <Button className='bg-teal-500'>
            <Link href={"/products"}>Return To Shop</Link>
          </Button>
        </div>
      </section>}

    </>
  )
}
