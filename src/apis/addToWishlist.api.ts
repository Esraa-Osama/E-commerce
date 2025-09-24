"use server"
import { getUserToken } from "@/lib/server-utils";

export async function addToWishlist(productId: string) {
    try {
        const token = await getUserToken()
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/wishlist`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                token: token as string
            },
            body: JSON.stringify({
                productId: productId
            })
        })

        const data = await res.json()
        if (!res.ok) {
            return {
                data: null,
                success: false,
                message: data.message || "Failed to add product to wishlist",
            }
        }

        return {
            data: data,
            success: true,
            message: data.message || "Product added to wishlist successfully",
        }
    } catch (error) {
        return {
            data: null,
            success: false,
            message: error as string || "Something went wrong",
        }
    }
}