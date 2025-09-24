"use client"
import Image from 'next/image'
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import type { SwiperOptions } from "swiper/types"
import { Swiper as SwiperType } from "swiper"; 


const swiperOptions: SwiperOptions = {
    direction: "vertical",
    spaceBetween: 10,
    modules: [FreeMode, Navigation, Thumbs],
}

export default function ProductSlider({ images }: { images: string[] }) {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

    return (
        <div className="flex justify-start">
            <Swiper
                {...swiperOptions}
                onSwiper={setThumbsSwiper}
                slidesPerView={images.length >= 4 ? 4 : images.length}
                freeMode={true}
                watchSlidesProgress={true}
                className="product-slider-thumbs w-45 h-[500px]"
            >
                {images?.map((image, idx) => (
                    <SwiperSlide key={idx}>
                        <Image
                            src={image}
                            alt={`product slide ${idx + 1}`}
                            width={100}
                            height={100}
                            className="w-full h-24 object-contain cursor-pointer bg-gray-100"
                            loading="lazy"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
            <Swiper
                {...swiperOptions}
                thumbs={{ swiper: thumbsSwiper }}
                className="product-slider w-2/3 h-[500px] bg-gray-100"
            >
                {images?.map((image, idx) => (
                    <SwiperSlide key={idx}>
                        <Image
                            src={image}
                            alt={`product slide ${idx + 1}`}
                            width={500}
                            height={500}
                            className="w-full h-[32rem] object-contain bg-gray-100"
                            loading="lazy"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
