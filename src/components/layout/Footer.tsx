import { Facebook, Instagram, Linkedin, SendHorizonal, Twitter } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function Footer() {
    return (
        <div>
            <section className='py-20 bg-black text-white border-b border-b-zinc-700 border-b-opacity-25'>
                <div className="container mx-auto">
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-15'>
                        <div className='space-y-4 mx-auto w-3/4 md:w-full'>
                            <h2 className='text-2xl font-semibold'>Exclusive</h2>
                            <h3 className='text-xl font-medium'>Subscribe</h3>
                            <p>Get 10% off your first order</p>
                            <div className='relative w-fit'>
                                <input type="email" placeholder='Enter your email' className='border border-white p-3 rounded' />
                                <SendHorizonal className='absolute top-[0.8rem] right-[1rem]' />
                            </div>

                        </div>
                        <div className='space-y-4 mx-auto w-3/4 md:w-full'>
                            <h3 className='text-xl font-medium'>Support</h3>
                            <p>111 Bejoy sarani, Dhaka, DH 1515, Bangladesh.</p>
                            <p>exclusive@gmail.com</p>
                            <p>+88015-88888-9999</p>
                        </div>
                        <div className='space-y-4 mx-auto w-3/4 md:w-full'>
                            <h3 className='text-xl font-medium'>Account</h3>
                            <p><Link href={"/profile"}>My Account</Link></p>
                            <p><Link href={"/login"}>Login</Link> / <Link href={"/register"}>Register</Link></p>
                            <p><Link href={"/cart"}>Cart</Link></p>
                            <p><Link href={"/wishlist"}>Wishlist</Link></p>
                            <p><Link href={"/products"}>Shop</Link></p>
                        </div>
                        <div className='space-y-4 mx-auto w-3/4 md:w-full'>
                            <h3 className='text-xl font-medium'>Quick Link</h3>
                            <p><Link href={"/policy"}>Privacy Policy</Link></p>
                            <p><Link href={"/termsofservice"}>Terms Of Service</Link></p>
                            <p><Link href={"/faq"}>FAQ</Link></p>
                            <p><Link href={"/contact"}>Contact</Link></p>
                        </div>
                        <div className='space-y-4 mx-auto w-3/4 md:w-full'>
                            <h3 className='text-xl font-medium'>Download App</h3>
                            <p className='text-sm text-zinc-400'>Save $3 With App New User Only</p>
                            <div className='flex items-center gap-4'>
                                <div><Facebook /></div>
                                <div><Twitter /></div>
                                <div><Instagram /></div>
                                <div><Linkedin /></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='py-5 bg-black text-zinc-700 text-center'>
                <div className="contaier mx-auto">
                    <p>@ Copyright Rimel 2022. All right reserved</p>
                </div>
            </section>
        </div>
    )
}
