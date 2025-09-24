import { getSubcategoryDetails } from '@/apis/subcategoryDetails.api';
import { Button } from '@/components/ui/button';
import { ICategoryDetailsResponse } from '@/interfaces/categoryDetails.interface';
import Link from 'next/link';
import React from 'react'

export default async function SubCategoryDetails({ params: { subCategoryId } }: { params: { subCategoryId: string } }) {


  const subcategoryDetails: ICategoryDetailsResponse = await getSubcategoryDetails(subCategoryId)

  return (
    <section className="relative py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border-2 border-teal-100 overflow-hidden">
          <div className="relative h-60 rounded-2xl border-2 border-teal-500 flex items-center justify-center">
            <h1 className="text-4xl font-extrabold text-teal-500 drop-shadow-md">
              {subcategoryDetails.data.name}
            </h1>
          </div>

          <div className="p-8 text-center">
            <p className="text-gray-600 text-lg mb-8 dark:text-white">
              Explore the <span className="font-semibold text-black dark:text-white">{subcategoryDetails.data.name}</span> collection and discover more products within this subcategory.
            </p>

            <div className="flex justify-center gap-4">
              <Button asChild className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg shadow-md">
                <Link href={`/subcategories`}>← Back to subcategories</Link>
              </Button>
              <Button asChild variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50 px-6 py-3 rounded-lg">
                <Link href={`/subcategories/${subCategoryId}/products`}>View Products →</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>

  )
}
