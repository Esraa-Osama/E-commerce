export async function getProductDetails(productId: string) {
    try {
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${productId}`, {
            cache: "no-cache"
        })
        if (!res.ok) {
            throw new Error(res.statusText || "Failed to fetch product details");

        }
        const data = await res.json()
        return data

    } catch (error) {
        return { error: error as string }
    }
}



