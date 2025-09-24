"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import slide1 from "@/assets/images/slider-image-1.jpeg"
import slide2 from "@/assets/images/slider-image-2.jpeg"
import slide3 from "@/assets/images/slider-image-3.jpeg"
import Image from 'next/image';
import CategoriesList from './CategoriesList';


const swiperOptions = {
    pagination: {
        clickable: true,
        bulletClass: "swiper-pagination-bullet !size-4 !border-2",
        bulletActiveClass: "swiper-pagination-bullet-active !bg-teal-500 !border-white"
    },
    loop: true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false
    },
    modules: [Pagination, Autoplay]
}

const images = [
    { path: slide1.src, label: "Slide 1" },
    { path: slide2.src, label: "Slide 2" },
    { path: slide3.src, label: "Slide 3" },
]

export default function MainSlider() {
    return (
        <section className='py-10'>
            <div className="container mx-auto">
                <div className='grid grid-cols-1 md:grid-cols-5 gap-10'>
                    <CategoriesList />
                    <div className='md:col-span-4'>
                        <Swiper className='main-slider'
                            {...swiperOptions}
                        >
                            {images.map((img, idx) => {
                                return <SwiperSlide key={idx}>
                                    <Image src={img.path} alt={img.label} width={600} height={344} className='w-full h-[21.5rem] object-cover' loading='lazy' />
                                </SwiperSlide>
                            })}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section >
    )
}
