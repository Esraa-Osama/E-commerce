import { getAllProducts } from '@/apis/products.api';
import { IProduct } from '@/interfaces/products.interface';
import React, { Suspense } from 'react'
import SectionTitle from '../shared/SectionTitle';
import { Button } from '../ui/button';
import Link from 'next/link';
import ProductItem from '../products/ProductItem';
import { GridSkeleton } from '../shared/GridSkeleton';

export default async function ProductsSection() {

    const allProducts = await getAllProducts(8)
    const { data: products }: { data: IProduct[] } = allProducts


    return (
        <section className='py-10'>
            <div className="container mx-auto">
                <SectionTitle categories={false} title={"Our Products"} subTitle={"Explore Our Products"} />
                <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-15 mb-15'>
                    {products && products.map((product) => {
                        return <Suspense key={product._id} fallback={<GridSkeleton />}>
                            <ProductItem key={product._id} product={product} />
                        </Suspense>
                    })}
                </div>
                <div className='flex justify-center'>
                    <Button className='bg-teal-500' asChild>
                        <Link href={"/products"}>View All Products</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
