export async function getCategoryDetails(categoryId: string) {
    try {
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/categories/${categoryId}`)
        if (!res.ok) {
            throw new Error(res.statusText || "Failed to fetch category details");
        }
        const data = await res.json()
        return data

    } catch (error) {
        return { error: error as string }
    }
}

