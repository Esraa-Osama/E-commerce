export async function getAllSubcategoriesOnCategory(categoryId: string) {
    try {
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/categories/${categoryId}/subcategories`)
        if (!res.ok) {
            throw new Error(res.statusText || "Failed to fetch Subcategory");
        }
        const data = await res.json()
        return data

    } catch (error) {
        return { error: error as string }
    }
}

