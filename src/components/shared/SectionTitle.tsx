import { ArrowLeftCircle, ArrowRightCircle } from 'lucide-react'
import React from 'react'

export default function SectionTitle({ title, subTitle, categories = false }: { title: string, subTitle: string, categories: boolean }) {
  return (
    <div>
      <h2 className='font-semibold text-teal-500 mb-5 ps-9 relative title-marker'>{title}</h2>
      <div className='flex items-center gap-30'>
        <div className='section-title mb-15'>
          <span className='text-4xl font-semibold'>{subTitle}</span>
        </div>
        {categories && <div className='relative mb-15 ms-auto'>
          <ArrowLeftCircle className="swiper-button-prev stroke-teal-500" />
        </div>}
        {categories && <div className='relative mb-15'>
          <ArrowRightCircle className="swiper-button-next stroke-teal-500" />
        </div>}
      </div>

    </div>
  )
}
