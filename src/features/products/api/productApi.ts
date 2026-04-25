import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { products } from "../data/products.mock";
import { Product } from "../model/productTypes";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      queryFn: async () => ({ data: products }),
    }),

    getProductById: builder.query<Product | undefined, number>({
      queryFn: async (id) => ({
        data: products.find((product) => product.id === id),
      }),
    }),
  }),
});

export const { useGetProductsQuery, useGetProductByIdQuery } = productApi;