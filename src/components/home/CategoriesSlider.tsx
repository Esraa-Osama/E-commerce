"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { ICategory } from '@/interfaces/categories.interface';
import Image from 'next/image';
import Link from 'next/link';

export const swiperOptions = {
    slidesPerView: 1,
    spaceBetween: 0,
    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 5,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 10,
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 15,
        },
        1600: {
            slidesPerView: 6,
            spaceBetween: 30,
        },
    },
    pagination: {
        clickable: true,
        bulletClass: "swiper-pagination-bullet !size-4 !border-2 dark:!bg-white",
        bulletActiveClass: "swiper-pagination-bullet-active !bg-teal-500 !border-white",

    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    modules: [Pagination, Navigation],

}


export default function CategoriesSwiper({ categories }: { categories: ICategory[] }) {
    return (
        <div>
            <Swiper className='categories-slider mb-20'
                {...swiperOptions}
            >

                {categories && categories.map((category) => {
                    return <SwiperSlide key={category._id} className='mb-8'>
                        <Link href={`/categories/${category._id}`}>
                            <Image src={category.image} alt={category.name} width={270} height={250} className='w-full h-[15.625rem] object-contain bg-gray-100 mb-4' loading='lazy' />
                            <h3 className='font-medium'>{category.name}</h3>
                        </Link>
                    </SwiperSlide>
                })}

            </Swiper>
        </div>
    )
}

