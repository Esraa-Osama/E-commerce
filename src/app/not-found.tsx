import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <section className='py-20'>
      <div className="container mx-auto">
        <div className='flex flex-col justify-center items-center py-30'>
          <h1 className='font-bold text-8xl mb-5'>404 Not Found</h1>
          <p className='mb-5'>You visited page is not found, you may go home page</p>
          <Button asChild className='bg-teal-500'>
            <Link href={"/"}>Back to home page</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
