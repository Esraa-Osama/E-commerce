export async function getAllProducts(limit = 40, categoryId?: string) {
    try {
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?${categoryId ? `limit=${limit}&category[in]=${categoryId}` : `limit=${limit}`}`)
        if (!res.ok) {
            throw new Error(res.statusText || "Failed to fetch products");
        }
        const data = await res.json()
        return data
    } catch (error) {
        return { error: error as string }
    }
}


