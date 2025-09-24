import { getAllSubcategories } from '@/apis/subcategories.api'
import SectionTitle from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';
import { ICategoryResponse } from '@/interfaces/categories.interface';
import Link from 'next/link';
import React from 'react'

export default async function SubcategoriesPage() {

  const subcategories: ICategoryResponse = await getAllSubcategories(10)

  return (

    <section className="relative py-20 bg-gray-50 dark:bg-zinc-900">
      <div className="container mx-auto px-6">
        <SectionTitle title="Subcategories" subTitle="Browse By Subcategory" categories={false} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {subcategories.data.map((subcategory) => (
            <Link
              key={subcategory._id}
              href={`/subcategories/${subcategory._id}`}
              className="relative group overflow-hidden rounded-2xl shadow-lg border-2 border-teal-600 bg-white dark:bg-zinc-700
                     hover:bg-teal-600 dark:hover:bg-teal-600 transition-all duration-500 p-10 flex flex-col justify-center items-center text-center"
            >
              <div className="z-10 flex flex-col items-center">
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-white dark:group-hover:text-black transition">
                  {subcategory.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-white group-hover:text-white/90 dark:group-hover:text-black/90 transition">
                  Dive into the <span className="font-semibold">{subcategory.name}</span> collection.
                </p>
                <span className="mt-6 inline-block bg-teal-600 text-white font-semibold px-5 py-2 rounded-full shadow-md 
                             group-hover:bg-white group-hover:text-teal-600 border-2 border-transparent group-hover:border-white transition">
                  Browse →
                </span>
              </div>
            </Link>
          ))}
        </div>
        <Button className='bg-teal-500 mt-5' asChild>
          <Link href={"/subcategories/allsubcategories"}>Show More Subcategories</Link>
        </Button>
      </div>
    </section>


  )
}
