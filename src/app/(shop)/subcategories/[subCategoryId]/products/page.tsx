import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

export default function SubcategoryProducts() {
  return (
    <section className='py-20'>
      <div className="container mx-auto">
        <h2 className='text-2xl font-semibold mb-5'>No products is this subcategory!</h2>
        <Button className='bg-teal-500'>
          <Link href={"/subcategories"}>Return To Subcategories</Link>
        </Button>
      </div>
    </section>
  )
}
