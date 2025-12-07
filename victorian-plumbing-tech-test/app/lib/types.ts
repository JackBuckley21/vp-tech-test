export interface Product {
    id: string;
    productName: string;
    price: {
        currencyCode: string;
        priceIncTax: number;
        priceExcTax: number;
        isOnPromotion: boolean;
        monthlyFinanceEstimate?: number;
    };
    image: {
        url: string;
        attributes: {
            imageAlt: string;
        };
    };
    reviewsCount: number;
    averageRating?: number;
    brand?: {
        name: string;
        image?: {
            url: string;
            attributes?: {
                imageAlt: string;
            };
        };
    };
    stockStatus: {
        status: string;
    };
    attributes?: {
        isBestSeller?: boolean;
        isShortProjection?: boolean;
    };
}

export interface FacetOption {
    identifier: string;
    value: any;
    displayValue: string;
    productCount: number;
    priority: number;
}

export interface Facet {
    identifier: string;
    displayName: string;
    priority: number;
    options: FacetOption[];
    facetType: number;
}

export interface Pagination {
    from: number;
    size: number;
    total: number;
    sortType: number;
}

export interface ApiResponse {
    pagination: Pagination;
    facets: Facet[];
    products: Product[];
}