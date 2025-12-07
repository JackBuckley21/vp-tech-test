import { getProducts } from "./lib/api";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import { FacetOption } from "./lib/types";

interface HomeProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home(props: HomeProps) {
    const searchParams = await props.searchParams;

    const currentQuery = typeof searchParams.query === "string" ? searchParams.query : "toilets";

    let activeFacets: Record<string, FacetOption[]> = {};
    if (typeof searchParams.filters === "string") {
        try {
            activeFacets = JSON.parse(searchParams.filters);
        } catch (e) {
            console.error("Failed to parse filters", e);
        }
    }

    const [data, staticData] = await Promise.all([
        getProducts(currentQuery, 0, 1, activeFacets),
        getProducts(currentQuery, 0, 1, {})
    ]);

    return (
        <div className="min-h-screen bg-[#f2f2f2] font-sans text-gray-900">
            <main className="max-w-[1400px] mx-auto px-4 py-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-6">
                    {staticData ? (
                        <Filters
                            facets={staticData.facets}
                            activeQuery={currentQuery}
                        />
                    ) : (
                        <div className="hidden lg:block lg:col-span-3"/>
                    )}

                    <div className="lg:col-span-9">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                            <div className="relative w-full sm:w-auto">
                                <label className="text-xs text-gray-500 block mb-1">
                                    Sort By
                                </label>
                                <select className="border border-gray-300 bg-white py-2 pl-3 pr-8 rounded-sm text-sm font-medium w-full sm:w-56 shadow-sm focus:outline-none hover:border-gray-400 cursor-pointer">
                                    <option value={1}>Recommended</option>
                                    <option value={2}>Price: Low to High</option>
                                    <option value={3}>Price: High to Low</option>
                                </select>
                            </div>
                        </div>

                        {data ? (
                            <ProductGrid
                                initialProducts={data.products}
                                pagination={data.pagination}
                                currentQuery={currentQuery}
                                activeFacets={activeFacets}
                            />
                        ) : (
                            <div className="p-10 text-center text-gray-500">Loading...</div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}