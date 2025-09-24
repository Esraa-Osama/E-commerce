"use client"
import { motion } from "framer-motion"
import { ShoppingCart, Shirt, Handbag, Gift, Watch, Headphones, Laptop } from "lucide-react"

export default function EcommerceLoader() {
  return (
    <div className="flex justify-center items-center h-screen bg-white dark:bg-black">
      <div className="relative w-40 h-40 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="absolute w-full h-full rounded-full border-2 border-dashed border-gray-300"
        >
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            className="absolute inset-0"
          >
            <div className="absolute -top-7 left-1/2 -translate-x-1/2">
              <Shirt className="w-8 h-8 text-green-500" />
            </div>
            <div className="absolute top-1/4 -right-7">
              <Handbag className="w-8 h-8 text-blue-500" />
            </div>
            <div className="absolute top-3/4 -right-6">
              <Gift className="w-8 h-8 text-purple-500" />
            </div>
            <div className="absolute -bottom-7 left-1/2 -translate-x-1/2">
              <Watch className="w-8 h-8 text-orange-500" />
            </div>
            <div className="absolute top-1/4 -left-7">
              <Headphones className="w-8 h-8 text-red-500" />
            </div>
            <div className="absolute top-3/4 -left-6">
              <Laptop className="w-8 h-8 text-teal-500" />
            </div>
          </motion.div>
        </motion.div>
        <ShoppingCart className="w-10 h-10 text-black stroke-teal-700" />
      </div>
    </div>
  )
}

