import { getProductDetails } from '@/apis/productDetails.api';
import { getAllProducts } from '@/apis/products.api';
import AddToCartBtn from '@/components/products/AddToCartBtn';
import AddToWishlistBtn from '@/components/products/AddToWishlistBtn';
import ProductItem from '@/components/products/ProductItem';
import ProductSlider from '@/components/products/ProductSlider';
import SectionTitle from '@/components/shared/SectionTitle';
import { IProduct, IProductResponse } from '@/interfaces/products.interface';
import { getUserToken } from '@/lib/server-utils';
import { Heart, RefreshCcw, Star, Truck } from 'lucide-react';
import Link from 'next/link';
import React from 'react'


export default async function ProductDetails({ params: { productId } }: { params: { productId: string } }) {

  const token = await getUserToken()
  const productDetails = await getProductDetails(productId)
  const { data: product }: { data: IProduct } = productDetails

  const relatedProducts: IProductResponse = await getAllProducts(8, product.category._id)
  const { data: products }: { data: IProduct[] } = relatedProducts

  return (
    <>
      <section className='py-20'>
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <ProductSlider images={product.images} />
            </div>
            <div className="lg:col-span-1">
              <h1 className='font-semibold text-2xl mb-4'>{product.title}</h1>
              <div className='flex items-center gap-x-1 mb-4'>
                <Star className='text-yellow-400 fill-yellow-400' />
                <span className='text-sm font-semibold text-gray-500'>
                  ({product.ratingsQuantity})
                </span>
              </div>
              <span className='text-2xl mb-6 block'>{product.price} EGP</span>
              <p className='text-sm border-b border-b-gray-400 pb-6 mb-6'>{product.description}</p>
              {token && (
                <div className='flex items-center gap-4 mb-10'>
                  <AddToCartBtn className='grow-1 bg-teal-500' productId={product._id}>
                    Add to cart
                  </AddToCartBtn>
                  <AddToWishlistBtn
                    className="bg-white rounded-full w-9 h-9 cursor-pointer group/item hover:bg-red-600 dark:bg-black dark:hover:bg-red-600"
                    productId={product._id}
                  >
                    <Heart className="stroke-black size-5 group-hover/item:stroke-white dark:stroke-white dark:group-hover/item:stroke-white" />
                  </AddToWishlistBtn>
                </div>
              )}
              <ul className='border border-black/50 divide-y divide-black/50'>
                <li className='p-5 flex gap-4'>
                  <Truck size={40} />
                  <div className="font-medium">
                    <p className='mb-2'>Free Delivery</p>
                    <span className='text-xs'>
                      <Link href={"/ddddd"} className='underline'>Enter your postal code for Delivery Availability</Link>
                    </span>
                  </div>
                </li>
                <li className='p-5 flex gap-4'>
                  <RefreshCcw size={40} />
                  <div className="font-medium">
                    <p className='mb-2'>Return Delivery</p>
                    <span className='text-xs'>
                      Free 30 Days Delivery Returns. <Link href={"/ddddd"} className='underline'>Details</Link>
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className='py-20'>
        <div className="container mx-auto">
          <SectionTitle title='Related Products' subTitle="" categories={false} />
          <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-15 mb-15'>

            {products && products.map((product) => {

              return <ProductItem key={product._id} product={product} />
            })
            }
          </div>
        </div>
      </section>

    </>
  )
}





