"use client";

import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { Product, Pagination, FacetOption } from "../lib/types";
import { fetchMoreProducts } from "../actions";

interface ProductGridProps {
    initialProducts: Product[];
    pagination: Pagination;
    currentQuery: string;
    activeFacets: Record<string, FacetOption[]>;
}

export default function ProductGrid({
                                        initialProducts,
                                        pagination,
                                        currentQuery,
                                        activeFacets
                                    }: ProductGridProps) {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [page, setPage] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [totalResults, setTotalResults] = useState(pagination.total);

    useEffect(() => {
        setProducts(initialProducts);
        setTotalResults(pagination.total);
        setPage(0);
    }, [initialProducts, pagination.total]);

    const handleLoadMore = async () => {
        if (isLoading) return;
        setIsLoading(true);
        const nextPage = page + 1;

        try {
            const newData = await fetchMoreProducts(
                currentQuery,
                nextPage,
                1,
                activeFacets
            );

            if (newData && newData.products.length > 0) {
                setProducts((prev) => {
                    const existingIds = new Set(prev.map((p) => p.id));

                    const uniqueNewProducts = newData.products.filter(
                        (p) => !existingIds.has(p.id)
                    );

                    return [...prev, ...uniqueNewProducts];
                });
                setPage(nextPage);
            }
        } catch (error) {
            console.error("Error loading more products:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const hasMore = products.length < totalResults;

    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-96 bg-white rounded-sm border border-gray-200">
                <p className="text-lg font-medium text-gray-600">No products found.</p>
                <p className="text-gray-400 text-sm mt-1">Try adjusting your filters.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {hasMore && (
                <div className="flex flex-col items-center justify-center pt-4 pb-8">
                    <p className="text-sm text-gray-600 mb-3">
                        You've viewed {products.length} of {totalResults} results
                    </p>

                    <div className="w-64 h-1 bg-gray-200 rounded-full mb-4 overflow-hidden">
                        <div
                            className="h-full bg-[#006341] transition-all duration-500"
                            style={{ width: `${(products.length / totalResults) * 100}%` }}
                        />
                    </div>

                    <button
                        onClick={handleLoadMore}
                        disabled={isLoading}
                        className="bg-[#3e885b] text-white font-bold py-3 px-8 rounded-sm hover:bg-[#2f6a46] disabled:opacity-50 disabled:cursor-not-allowed transition-colors uppercase tracking-wide text-sm"
                    >
                        {isLoading ? "Loading..." : "Load More"}
                    </button>
                </div>
            )}
        </div>
    );
}