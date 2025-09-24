import { Headphones, ShieldCheck, Truck } from 'lucide-react'
import React from 'react'

export default function HomeFooter() {
    return (
        <section className='py-20'>
            <div className="container mx-auto">
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                    <div className='place-items-center'>
                        <div className='mb-6 bg-gray-300 w-20 h-20 rounded-full flex justify-center items-center'>
                            <div className='bg-black w-16 h-16 rounded-full flex flex-col justify-center items-center'>
                                <Truck className='stroke-white size-10 ' />
                            </div>
                        </div>
                        <p className='mb-2 text-xl font-semibold'>FREE AND FAST DELIVERY</p>
                        <p className='text-sm'>Free delivery for all orders over $140</p>
                    </div>
                    <div className='place-items-center'>
                        <div className='mb-6 bg-gray-300 w-20 h-20 rounded-full flex justify-center items-center'>
                            <div className='bg-black w-16 h-16 rounded-full flex flex-col justify-center items-center'>
                                <Headphones className='stroke-white size-10 ' />
                            </div>
                        </div>
                        <p className='mb-2 text-xl font-semibold'>24/7 CUSTOMER SERVICE</p>
                        <p className='text-sm'>Friendly 24/7 customer support</p>
                    </div>
                    <div className='place-items-center'>
                        <div className='mb-6 bg-gray-300 w-20 h-20 rounded-full flex justify-center items-center'>
                            <div className='bg-black w-16 h-16 rounded-full flex flex-col justify-center items-center'>
                                <ShieldCheck className='stroke-white size-10 ' />
                            </div>
                        </div>
                        <p className='mb-2 text-xl font-semibold'>MONEY BACK GUARANTEE</p>
                        <p className='text-sm'>We return money within 30 days</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
