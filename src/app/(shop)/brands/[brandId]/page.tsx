import { getBrandDetails } from '@/apis/brandDetails.api'
import { Button } from '@/components/ui/button';
import { IBrandDetailsResponse } from '@/interfaces/brand.interface';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

export default async function BrandsDetails({ params: { brandId } }: { params: { brandId: string } }) {


    const brandDetails: IBrandDetailsResponse = await getBrandDetails(brandId)


    return (
        <section className="py-20 bg-white relative dark:bg-zinc-900">
            <div className="container mx-auto">
                <div className=' px-6 flex flex-col items-center'>
                    <div className="w-48 h-48 rounded-full overflow-hidden shadow-lg border-2 border-teal-500 flex items-center justify-center mb-8">
                        <Image
                            src={brandDetails.data.image}
                            alt={brandDetails.data.name}
                            width={200}
                            height={200}
                            className="object-contain w-full h-full"
                        />
                    </div>
                    <h1 className="text-4xl font-extrabold text-teal-600 mb-4">{brandDetails.data.name}</h1>
                    <p className="text-center text-gray-600 text-lg max-w-xl mb-8 dark:text-white">
                        Discover products, explore quality, and get the latest updates from <span className='font-semibold'>{brandDetails.data.name}</span> brand.
                    </p>

                    <div className="flex gap-6">
                        <Button asChild className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg shadow-md">
                            <Link href={`/brands`}>← Back to Brands</Link>
                        </Button>
                        <Button asChild variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50 px-6 py-3 rounded-lg">
                            <Link href={`/brands/${brandDetails.data._id}/products`}>View Products →</Link>
                        </Button>
                    </div>
                </div>


            </div>
        </section>

    )
}
