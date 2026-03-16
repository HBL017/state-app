import { ProductResponse } from "@/lib/types/products";
import { fakeStoreApi } from "../api/api";

export const productApi = fakeStoreApi.injectEndpoints ({
    endpoints: (build) => ({
        getProducts: build.query<ProductResponse, void>({
            query: () => "/products"
        })
    })
})

// Export hooks for UI (client components) usage  
export const { useGetProductsQuery } = productApi