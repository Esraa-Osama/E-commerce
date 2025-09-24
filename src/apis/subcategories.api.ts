export async function getAllSubcategories(limit = 50) {
    try {
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/subcategories?limit=${limit}`)
        if (!res.ok) {
            throw new Error(res.statusText || "Failed to fetch subcategories");
        }
        const data = await res.json()
        return data

    } catch (error) {
        return { error: error as string }
    }
}

