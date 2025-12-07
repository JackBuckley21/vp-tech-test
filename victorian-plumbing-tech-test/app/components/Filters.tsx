"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Facet, FacetOption } from "../lib/types";

interface FiltersProps {
    facets: Facet[];
    activeQuery: string;
}

const LISTING_TYPES = [
    { name: "Toilets", slug: "toilets" },
    { name: "Baths", slug: "baths" },
    { name: "Basins", slug: "basins" },
    { name: "Showers", slug: "showers" }
];

export default function Filters({ facets, activeQuery }: FiltersProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const activeFiltersJson = searchParams.get("filters");
    const activeFilters: Record<string, FacetOption[]> = activeFiltersJson
        ? JSON.parse(activeFiltersJson)
        : {};

    const isSelected = (facetId: string, optionIdentifier: string) => {
        return activeFilters[facetId]?.some(
            (opt) => opt.identifier === optionIdentifier
        ) ?? false;
    };

    const handleFilterToggle = (facetIdentifier: string, option: FacetOption) => {
        const currentOptions = activeFilters[facetIdentifier] || [];
        const exists = currentOptions.find((o) => o.identifier === option.identifier);

        let newOptions;
        if (exists) {
            newOptions = currentOptions.filter((o) => o.identifier !== option.identifier);
        } else {
            newOptions = [...currentOptions, option];
        }

        const updatedFilters = { ...activeFilters };
        if (newOptions.length > 0) {
            updatedFilters[facetIdentifier] = newOptions;
        } else {
            delete updatedFilters[facetIdentifier];
        }

        const params = new URLSearchParams(searchParams.toString());
        if (Object.keys(updatedFilters).length > 0) {
            params.set("filters", JSON.stringify(updatedFilters));
        } else {
            params.delete("filters");
        }

        if (activeQuery !== "toilets") {
            params.set("query", activeQuery);
        }

        router.push(`/?${params.toString()}`);
    };

    const handleTypeChange = (newQuery: string) => {
        const params = new URLSearchParams();
        params.set("query", newQuery);
        router.push(`/?${params.toString()}`);
    };

    const clearAllFilters = () => {
        const params = new URLSearchParams();
        if (activeQuery !== "toilets") params.set("query", activeQuery);
        router.push(`/?${params.toString()}`);
    };

    const hasActiveFilters = Object.keys(activeFilters).length > 0;

    return (
        <aside className="hidden lg:block lg:col-span-3">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Filter By</h2>

            <div className="space-y-4">
                <div className="bg-white p-5 rounded-sm border border-gray-200 shadow-sm mb-4">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg text-gray-800">Product Type</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {LISTING_TYPES.map((type) => (
                            <button
                                key={type.slug}
                                onClick={() => handleTypeChange(type.slug)}
                                className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                                    activeQuery === type.slug
                                        ? "bg-gray-800 text-white border-gray-800"
                                        : "bg-white text-gray-600 border-gray-300 hover:border-gray-500"
                                }`}
                            >
                                {type.name}
                            </button>
                        ))}
                    </div>
                </div>

                {hasActiveFilters && (
                    <div className="bg-white p-5 rounded-sm border border-gray-200 shadow-sm mb-4">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg text-gray-800">Selected</h3>
                            <button onClick={clearAllFilters} className="text-xs text-red-600 hover:underline">
                                Clear All
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {Object.entries(activeFilters).map(([facetId, options]) =>
                                options.map((option) => (
                                    <button
                                        key={`${facetId}-${option.identifier}`}
                                        onClick={() => handleFilterToggle(facetId, option)}
                                        className="flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300 hover:bg-gray-200 group"
                                    >
                                        {option.displayValue}
                                        <span className="text-gray-400 group-hover:text-red-500 font-bold ml-1">×</span>
                                    </button>
                                ))
                            )}
                        </div>
                    </div>
                )}

                {facets.map((facet) => (
                    <div
                        key={facet.identifier}
                        className="bg-white p-5 rounded-sm border border-gray-200 shadow-sm mb-4"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg text-gray-800">
                                {facet.displayName}
                            </h3>
                            <span className="text-gray-400 text-xl cursor-pointer select-none">
                                -
                            </span>
                        </div>

                        <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                            {facet.options.map((option, idx) => {
                                const checked = isSelected(facet.identifier, option.identifier);

                                return (
                                    <div
                                        key={`${facet.identifier}-${idx}`}
                                        className="flex items-center gap-3 group cursor-pointer"
                                        onClick={() => handleFilterToggle(facet.identifier, option)}
                                    >
                                        <input
                                            type="checkbox"
                                            readOnly
                                            checked={checked}
                                            className={`w-5 h-5 border-gray-300 rounded focus:ring-0 cursor-pointer ${
                                                checked ? "bg-gray-800 text-white" : "text-gray-600"
                                            }`}
                                        />
                                        <label className="text-sm text-gray-600 group-hover:text-gray-900 cursor-pointer select-none">
                                            {option.displayValue}{" "}
                                            <span className="text-gray-400">
                                                ({option.productCount})
                                            </span>
                                        </label>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </aside>
    );
}