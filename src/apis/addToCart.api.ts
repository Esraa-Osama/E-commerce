"use server"
import { getUserToken } from "@/lib/server-utils";

export async function addToCart(productId: string) {
    try {
        const token = await getUserToken()
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/cart`, {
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
                message: data.message || "Failed to add product to cart"
            }
        }

        return {
            data: data,
            success: true,
            message: data.message || "Product added to cart successfully"
        }
    } catch (error) {
        return {
            data: null,
            success: false,
            message: error as string || "Something went wrong"
        }
    }
}