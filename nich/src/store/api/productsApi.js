import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'http://localhost:3333/'
  }),
  tagTypes: ['Products', 'Categories'],
  endpoints: (builder) => ({
    // Получить все товары
    getProducts: builder.query({
      query: () => 'products/all',
      providesTags: ['Products'],
    }),
    
    // Получить товар по ID
    getProductById: builder.query({
      query: (id) => `products/${id}`,
    }),
    
    // Получить все категории
    getCategories: builder.query({
      query: () => 'categories/all',
      providesTags: ['Categories'],
    }),
    
    // Получить товары по категории
    getProductsByCategory: builder.query({
      query: (categoryId) => `categories/${categoryId}`,
    }),
    
    // Отправить заказ
    sendOrder: builder.mutation({
      query: (orderData) => ({
        url: 'order/send',
        method: 'POST',
        body: orderData,
      }),
    }),
    
    // Отправить заявку на скидку
    sendSaleRequest: builder.mutation({
      query: (saleData) => ({
        url: 'sale/send',
        method: 'POST',
        body: saleData,
      }),
    }),
  }),
})

export const { 
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery,
  useSendOrderMutation,
  useSendSaleRequestMutation
} = productsApi