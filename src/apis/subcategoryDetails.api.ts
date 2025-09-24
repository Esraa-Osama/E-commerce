export async function getSubcategoryDetails(subcategoryId: string) {
    try {
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/subcategories/${subcategoryId}`)
        if (!res.ok) {
            throw new Error(res.statusText || "Failed to fetch subcategory details");
        }
        const data = await res.json()
        return data

    } catch (error) {
        return { error: error as string }
    }
}

