import { getAllProducts } from '@/apis/products.api';
import ProductItem from '@/components/products/ProductItem';
import { IProduct } from '@/interfaces/products.interface';
import React from 'react'

export default async function ProductsPage() {


  const allProducts = await getAllProducts()
  const { data: products }: { data: IProduct[] } = allProducts

  return (
    <section className='py-15'>
      <div className="container mx-auto">
        <div>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-15 mb-15'>
            {products && products.map((product) => {
              return <ProductItem key={product._id} product={product} />
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
