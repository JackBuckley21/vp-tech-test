export default function Loading() {
    return (
        <div className="min-h-screen bg-[#f2f2f2] font-sans text-gray-900">
            <main className="max-w-[1400px] mx-auto px-4 py-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-6">

                    <div className="hidden lg:block lg:col-span-3">
                        <div className="bg-white h-96 animate-pulse rounded-sm"></div>
                    </div>

                    <div className="lg:col-span-9">

                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                            <div className="w-full sm:w-56 h-10 bg-gray-200 animate-pulse rounded-sm"></div>
                            <div className="w-20 h-5 bg-gray-200 animate-pulse rounded-sm"></div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="h-[400px] bg-white animate-pulse rounded-sm"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}