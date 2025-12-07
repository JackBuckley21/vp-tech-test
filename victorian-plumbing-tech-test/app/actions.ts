"use server";

import { getProducts } from "./lib/api";
import { FacetOption } from "./lib/types";

export async function fetchMoreProducts(
    query: string,
    pageNumber: number,
    sort: number,
    facets: Record<string, FacetOption[]>
) {
    const data = await getProducts(query, pageNumber, sort, facets);
    return data;
}