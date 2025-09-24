import { getallCategories } from '@/apis/categories.api';
import SectionTitle from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';
import { ICategoryResponse } from '@/interfaces/categories.interface';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

export default async function CategoriesPage() {


  const categories: ICategoryResponse = await getallCategories()

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionTitle title="Categories" subTitle='Browse By Category' categories={false} />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {categories.data.map((cateory) => (
            <Link
              key={cateory._id}
              href={`/categories/${cateory._id}`}
              className="group bg-white dark:bg-zinc-900 shadow rounded-lg overflow-hidden border hover:shadow-lg transition"
            >
              <div className="relative w-full h-40">
                <Image
                  src={cateory.image}
                  alt={cateory.name}
                  fill
                  className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-medium text-gray-800 dark:text-white group-hover:text-teal-600 transition">
                  {cateory.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
        <h2 className='font-semibold mt-5 mr-5 inline'>Or browse by</h2>
        <Button asChild className='bg-teal-500 mt-5'>
          <Link href={"/subcategories"}>Subcategories</Link>
        </Button>
      </div>
    </section>
  )
}
