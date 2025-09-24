import { getallCategories } from '@/apis/categories.api';
import { ICategory } from '@/interfaces/categories.interface';
import React, { Suspense } from 'react'
import CategoriesSlider from './CategoriesSlider';
import SectionTitle from '../shared/SectionTitle';
import { Separator } from '../ui/separator';
import { GridSkeleton } from '../shared/GridSkeleton';

export default async function CategoriesSection() {

    const allCategories = await getallCategories()
    const { data: categories }: { data: ICategory[] } = allCategories


    return (
        <section className='py-15'>
            <div className="container mx-auto">
                <SectionTitle categories={true} title={"Categories"} subTitle={"Browse By Category"} />
                <Suspense fallback={<GridSkeleton />}>
                    <CategoriesSlider categories={categories} />
                </Suspense>
                <Separator />
            </div>
        </section>
    )
}
