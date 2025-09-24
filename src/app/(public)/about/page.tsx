import React from 'react'

export default function AboutPage() {
  return (
    <section className='py-20'>
      <div className="container mx-auto">
        <div className='grid grid-cols-1 md:grid-cols-2'>
          <div className="flex flex-col justify-center items-start">
            <h1 className='text-4xl font-semibold mb-5'>Our Story</h1>
            <p className='mb-5 text-lg'>Launched in 2015, Exclusive is South Asia’s premier online shopping marketplace
              with an active presence in Bangladesh. Supported by a wide range of tailored marketing,
              data, and service solutions, Exclusive has 10,500 sellers and 300 brands,
              and serves 3 million customers across the region.</p>
            <p className='text-lg'>Exclusive offers more than 1 million products, growing very fast.
              It provides a diverse assortment of categories ranging from consumer.</p>
          </div>

          <div className="flex justify-center items-center">
            <div className="relative w-[400px] h-[400px] flex items-center justify-center rounded-full overflow-hidden shadow-2xl">
              <div className="absolute w-full h-full bg-gradient-to-r from-teal-500 via-teal-600 to-teal-800 animate-pulse"></div>
              <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center shadow-inner">
                <h1 className="flex items-center gap-4 text-5xl font-bold">
                  <span className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-700 text-white rounded-md shadow-lg font-extrabold">
                    Ex
                  </span>
                  <span className="bg-gradient-to-r from-teal-300 via-teal-500 to-teal-700 bg-clip-text text-transparent">
                    clusive
                  </span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
