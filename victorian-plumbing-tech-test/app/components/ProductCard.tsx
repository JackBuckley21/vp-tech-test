import Image from "next/image";
import { Product } from "../lib/types";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const imageUrl = product.image?.url;
    const imageAlt = product.image?.attributes?.imageAlt || 'Product image';
    const rating = product.averageRating || 0;
    const reviewCount = product.reviewsCount || 0;
    const isBestSeller = product.attributes?.isBestSeller === true;
    const isSpaceSaver = product.attributes?.isShortProjection === true;


    const renderStars = (rating: number) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <span key={i} className={i <= rating ? "text-yellow-400" : "text-gray-300"}>
                    ★
                </span>
            );
        }
        return stars;
    };

    return (
        <div className="group relative bg-white border border-gray-200 rounded-sm hover:shadow-lg transition-shadow flex flex-col h-full">

            <div className="aspect-square w-full overflow-hidden bg-white relative">
                {isSpaceSaver && (
                    <div className="absolute top-0 right-0 bg-gray-600 text-white text-[10px] font-bold px-2 py-1 z-10 uppercase tracking-wider">
                        Space Saver
                    </div>
                )}

                {imageUrl ? (
                    <Image
                        src={imageUrl}
                        alt={imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="h-full w-full flex items-center justify-center text-gray-400 bg-gray-50">
                        No Image
                    </div>
                )}

                {isBestSeller && (
                    <div className="absolute bottom-0 left-0 right-0 bg-[#0081c9] text-white text-[10px] font-bold px-2 py-1 text-center z-10">
                        Best Seller
                    </div>
                )}
            </div>

            <div className="p-4 flex flex-col flex-1 gap-2 border-t border-gray-100">

                <div className="flex items-center gap-1">
                    {product.brand && product.brand.image ? (
                        <div className="h-4 w-auto relative">
                            <img src={product.brand.image.url} alt={product.brand.name} className="h-full object-contain" />
                        </div>
                    ) : (
                        (product.brand?.name === "Victorian Plumbing" || !product.brand) ? (
                            <>
                                <div className="bg-[#006341] text-white text-[10px] px-1 font-bold">VP</div>
                                <span className="text-[#006341] text-xs font-semibold">victorian plumbing</span>
                            </>
                        ) : (
                            <span className="text-gray-500 text-xs font-bold uppercase">{product.brand?.name}</span>
                        )
                    )}
                </div>

                <h3 className="text-sm font-medium text-gray-700 leading-snug min-h-[40px] line-clamp-2 hover:underline decoration-gray-400 underline-offset-2">
                    <a href="#">
                        <span aria-hidden="true" className="absolute inset-0" />
                        {product.productName}
                    </a>
                </h3>

                <div className="mt-auto pt-2">
                    <p className="text-xl font-bold text-[#cf0a2c]">
                        £{product.price.priceIncTax.toFixed(2)}
                    </p>
                    {product.price.isOnPromotion && (
                        <p className="text-xs text-gray-500 line-through">
                            was £{product.price.priceExcTax.toFixed(2)}
                        </p>
                    )}
                </div>

                <div className="flex items-center gap-1 mt-1">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${product.stockStatus.status === 'G' ? 'bg-green-100' : 'bg-green-100'}`}>
                        <span className="text-[#006341] text-[10px] font-bold">✓</span>
                    </div>
                    <span className="text-[#006341] text-sm font-medium">In Stock</span>
                </div>

                <div className="flex items-center gap-1">
                    <div className="flex text-sm">
                        {renderStars(rating)}
                    </div>
                    <span className="text-xs text-gray-500">
                        {reviewCount > 0 ? `(${reviewCount})` : ''}
                    </span>
                </div>
            </div>
        </div>
    );
}