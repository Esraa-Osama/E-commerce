"use client"
import { getallCategories } from '@/apis/categories.api'
import { ICategory } from '@/interfaces/categories.interface'
import { ChevronRight, LucideLoader } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

export default function CategoriesList() {

    const [isLoading, setIsLoading] = useState(false)
    const [categories, setCategories] = useState<ICategory[] | null>(null)

    useEffect(() => {
        async function getCategories() {
            setIsLoading(true)
            const allCategories = await getallCategories()
            const { data: categories }: { data: ICategory[] } = allCategories
            setCategories(categories)
            setIsLoading(false)
        }
        getCategories()
    }, [])


    return (
        <div className='md:col-span-1'>
            <ul className='hidden md:block space-y-3 relative after:content-[""] after:absolute after:-top-10 after:right-0 after:w-[0.0625rem] after:h-[28.5rem] lg:after:h-[24.25rem] after:bg-gray-200'>

                {isLoading && <LucideLoader className='animate-spin size-10' />}
                {categories?.map((category, idx) => {
                    return <li key={category._id}>
                        <div className='flex justify-between items-center'>
                            <Link href={`/categories/${category._id}`}>
                                {category.name}
                            </Link>
                            {(idx === 1 || idx === 2) && <Link href={`/categories/${category._id}`}>
                                <ChevronRight />
                            </Link>}
                        </div>
                    </li>
                })}

            </ul>
            <ul className='md:hidden sm:flex sm:flex-wrap sm:justify-between sm:items-center text-center space-y-3'>
                {isLoading && <LucideLoader className='animate-spin size-10' />}
                {categories?.map((category, idx) => {
                    return <li key={category._id} className={`sm:w-1/2 ${idx % 2 === 0 ? "sm:border-r sm:border-gray-300" : ""}`}>
                        <div className='flex justify-center items-center gap-2'>
                            <Link href={`/categories/${category._id}`}>
                                {category.name}
                            </Link>
                            {(idx === 1 || idx === 2) && <Link href={`/categories/${category._id}`}>
                                <ChevronRight />
                            </Link>}
                        </div>
                    </li>
                })}

            </ul>
        </div>
    )
}




