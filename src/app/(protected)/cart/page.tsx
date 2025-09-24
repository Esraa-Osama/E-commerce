"use client"
import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { clearUserCart } from '@/apis/clearCart.api'
import { toast } from 'sonner'
import { removeCartItem } from '@/apis/removeCartItem.api'
import { updateProductQuantity } from '@/apis/updateProductQuantity.api'


export default function CartPage() {
  const { cartDetails, setCartDetails } = useCart()

  async function removeCartItems() {
    const res = await clearUserCart()

    if (res?.data?.message === "success") {
      toast.success("Cart cleared successfully", {
        position: "top-center"
      })
      setCartDetails(null)
    } else {
      toast.error(res?.message, {
        position: "top-center"
      })
    }

  }

  async function removeCartProduct(productId: string) {
    const res = await removeCartItem(productId)

    if (res?.success) {
      toast.success(res?.message, {
        position: "top-center"
      })
      setCartDetails(res.data)
    } else {
      toast.error(res?.message, {
        position: "top-center"
      })
    }
  }

  async function updateQuantity(productId: string, count: number) {
    const res = await updateProductQuantity(productId, count)

    if (res?.success) {
      toast.success(res?.message, {
        position: "top-center"
      })
      setCartDetails(res.data)
    } else {
      toast.error(res?.message, {
        position: "top-center"
      })
    }
  }

  return (
    <>
      {(cartDetails?.numOfCartItems ?? 0) > 0 ?
        <section className='py-20'>
          <div className="container mx-auto">
            <section className='mb-20'>
              <Table className='mb-6'>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead className="text-right">Subtotal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cartDetails && cartDetails.data.products.map((cartProduct) => {
                    return <TableRow key={cartProduct._id}>
                      <TableCell className="font-medium">
                        <div className='flex items-center gap-5 relative'>
                          <Image
                            src={cartProduct.product.imageCover}
                            alt={cartProduct.product.title}
                            width={54}
                            height={54} />
                          <Badge
                            onClick={() => { removeCartProduct(cartProduct.product._id) }}
                            className="absolute dark:bg-red-500 top-1 -start-1 h-5 w-5 rounded-full px-1 font-mono tabular-nums cursor-pointer"
                            variant="destructive"
                          >
                            <X />
                          </Badge>

                          <h2>{cartProduct?.product?.title?.length > 30 ?
                            cartProduct.product.title.slice(0, 30) + "...." : cartProduct.product.title}</h2>
                        </div>
                      </TableCell>
                      <TableCell>{cartProduct.price}</TableCell>
                      <TableCell>
                        <div className='flex items-center gap-3'>
                          <Button className='cursor-pointer' variant={"outline"} size={"sm"} onClick={() => { updateQuantity(cartProduct.product._id, cartProduct.count - 1) }}>-</Button>
                          {cartProduct.count}
                          <Button className='bg-teal-500 cursor-pointer' size={"sm"} onClick={() => { updateQuantity(cartProduct.product._id, cartProduct.count + 1) }}>+</Button>
                        </div>

                      </TableCell>
                      <TableCell className="text-right">${cartProduct.price * cartProduct.count}</TableCell>
                    </TableRow>
                  })}
                </TableBody>
              </Table>

              <div className='flex justify-between'>
                <Button variant={"outline"} className='cursor-pointer'>
                  <Link href={"/products"}>Return To Shop</Link>
                </Button>
                <Button className='bg-teal-500 cursor-pointer' onClick={removeCartItems}>
                  Remove All
                </Button>
              </div>
            </section>

            <section className='flex justify-between items-start'>
              <div className="flex items-center gap-4 w-5/12">
                <Input placeholder='Coupon Code' />
                <Button className='bg-teal-500 cursor-pointer'>
                  Apply Coupon
                </Button>
              </div>
              <div className='w-5/12 py-8 px-6 border border-black'>
                <h3 className='font-bold mb-6 text-xl'>Cart Total</h3>
                <ul className='divide-y divide-grey-950'>
                  <li className='py-6 flex justify-between'>
                    <span>Subtotal:</span> <span>${cartDetails?.data.totalCartPrice}</span>
                  </li>
                  <li className='py-6 flex justify-between'>
                    <span>Shipping:</span> <span>Free</span>
                  </li>
                  <li className='py-6 flex justify-between'>
                    <span>Total:</span> <span>${cartDetails?.data.totalCartPrice}</span>
                  </li>
                </ul>

                <div className='flex justify-center'>
                  <Button className='bg-teal-500 cursor-pointer' asChild>
                    <Link href={"/checkout"}>Proceed To Checkout</Link>
                  </Button>
                </div>
              </div>
            </section>
          </div>
        </section> : <section className='py-20'>
          <div className="container mx-auto">
            <h2 className='text-2xl font-semibold mb-5'>Your Cart Is Empty!</h2>
            <Button className='bg-teal-500'>
              <Link href={"/products"}>Return To Shop</Link>
            </Button>
          </div>
        </section>}
    </>
  )
}
