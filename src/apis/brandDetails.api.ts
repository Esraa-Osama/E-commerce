export async function getBrandDetails(brandId: string) {
    try {
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/brands/${brandId}`)
        if (!res.ok) {
            throw new Error(res.statusText || "Failed to fetch brand details");
        }
        const data = await res.json()
        return data

    } catch (error) {
        return { error: error as string }
    }
}

