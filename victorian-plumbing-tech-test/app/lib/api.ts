import { ApiResponse } from "./types";

export async function getProducts(
    query: string = "toilets",
    pageNumber: number = 0,
    sort: number = 1,
    facets: Record<string, any[]> = {}
): Promise<ApiResponse> {

    const sanitizedFacets: Record<string, any[]> = {};

    Object.keys(facets).forEach(key => {
        sanitizedFacets[key] = facets[key].map(option => ({
            identifier: option.identifier,
            value: option.value
        }));
    });

    const res = await fetch(
        "https://spanishinquisition.victorianplumbing.co.uk/interviews/listings?apikey=yj2bV48J40KsBpIMLvrZZ1j1KwxN4u3A83H8IBvI",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                query,
                pageNumber,
                size: 30,
                additionalPages: 0,
                sort,
                facets: sanitizedFacets,
            }),

            next: { revalidate: 60 },
        }
    );

    if (!res.ok) {
        console.error(`API Error: ${res.status} ${res.statusText}`);
        throw new Error("Failed to fetch products");
    }

    return res.json();
}