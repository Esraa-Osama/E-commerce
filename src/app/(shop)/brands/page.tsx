import { getAllBrands } from '@/apis/brands.api'
import SectionTitle from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';
import { IbrandsResponse } from '@/interfaces/brand.interface';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

export default async function BrandsPage() {

  const allBrands: IbrandsResponse = await getAllBrands(10)

  return (
    <section className="py-20 bg-white dark:bg-zinc-900">
      <div className="container mx-auto px-6">
        <SectionTitle title='Our Brands' subTitle='Browse By Brands' categories={false} />
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-16 place-items-center">
          {allBrands.data.map((brand) => (
            <Link href={`/brands/${brand._id}`}
              key={brand._id}
              className="relative group w-32 h-32 rounded-full border-2 border-teal-300 overflow-hidden flex items-center justify-center bg-white shadow-md hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-500 cursor-pointer"
            >
              <Image
                src={brand.image}
                alt={brand.name}
                width={200}
                height={200}
                className="w-20 h-20 object-contain transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-semibold text-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-md px-2 py-1 rounded-md shadow-sm">
                {brand.name}
              </div>
            </Link>
          ))}
        </div>
        <Button className='bg-teal-500 mt-5' asChild>
          <Link href={"/brands/allbrands"}>Show More Brands</Link>
        </Button>
      </div>
    </section>
  )
}


