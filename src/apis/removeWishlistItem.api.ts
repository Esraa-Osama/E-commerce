"use server"
import { getUserToken } from "@/lib/server-utils";

export async function removeWiahlistItem(productId: string) {
    try {
        const token = await getUserToken()
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/wishlist/${productId}`, {
            method: "DELETE",
            headers: {
                token: token as string
            }
        })

        const data = await res.json()
        if (!res.ok) {
            return {
                data: null,
                success: false,
                message: data.message || "Failed delete product from wishlist",
            }
        }

        return {
            data: data,
            success: true,
            message: data.message || "Product deleted successfully",
        }
    } catch (error) {
        return {
            data: null,
            success: false,
            message: error as string || "Something went wrong",
        }
    }
}