import { getCategoryDetails } from '@/apis/categoryDetails.api'
import { getAllSubcategoriesOnCategory } from '@/apis/getAllSubcategoriesOnCategory.api';
import { ICategoryDetailsResponse } from '@/interfaces/categoryDetails.interface';
import { ISubCategoriesOnCategoryResponse } from '@/interfaces/subCategoriesOnCategory.interface';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

export default async function CategoryDetails({ params: { categoryId } }: { params: { categoryId: string } }) {



    const categoryDetails: ICategoryDetailsResponse = await getCategoryDetails(categoryId)

    const subCategoriesOnCategory: ISubCategoriesOnCategoryResponse = await getAllSubcategoriesOnCategory(categoryId)


    return (
        <>
            <section className="relative py-24 bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white overflow-hidden">
                <div className="container mx-auto px-6 text-center relative z-10">
                    <div className="inline-block relative overflow-hidden rounded-2xl shadow-2xl border-4 border-teal-500">
                        <Image
                            src={categoryDetails.data.image}
                            alt={categoryDetails.data.name}
                            width={400}
                            height={400}
                            className="transform transition-transform duration-700 hover:scale-110"
                        />
                    </div>
                    <h1 className="mt-8 text-5xl font-extrabold tracking-tight">
                        {categoryDetails.data.name} Category
                    </h1>
                    {subCategoriesOnCategory.results > 0 && <p className="mt-4 max-w-2xl mx-auto text-lg opacity-80">
                        Discover all subcategories under <span className="font-semibold">{categoryDetails.data.name}</span> and explore more.
                    </p>}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
            </section>

            {subCategoriesOnCategory.results > 0 ? <section className="py-20 bg-gray-100 dark:bg-zinc-950">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-16 text-black dark:text-white">
                        Subcategories of {categoryDetails.data.name}
                    </h2>

                    <div className="relative border-l-4 border-teal-500 pl-8 space-y-16">
                        {subCategoriesOnCategory.data.map((subCategory, index) => (
                            <Link
                                key={subCategory._id}
                                href={`/subcategories/${subCategory._id}`}
                                className={`group block relative p-6 bg-white dark:bg-zinc-700 rounded-xl shadow-lg transition-transform hover:scale-105 hover:shadow-2xl ${index % 2 === 0 ? "ml-0" : "ml-12"
                                    }`}
                            >
                                <h3 className="text-2xl font-bold text-black dark:text-white group-hover:text-teal-600 transition">
                                    {subCategory.name}
                                </h3>
                                <p className="mt-2 text-gray-600 text-sm dark:text-white">
                                    Explore products and collections in <span className='font-bold'>{subCategory.name}</span>.
                                </p>
                                <span className="absolute -left-12 top-6 flex items-center justify-center w-8 h-8 rounded-full bg-teal-500 text-white shadow-md">
                                    {index + 1}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section> : <section className='py-20'>
                <div className="container mx-auto">
                    <h2 className='text-2xl font-semibold mb-5'>No subcategories for {categoryDetails.data.name} category!</h2>
                </div>
            </section>}
        </>
    )
}
