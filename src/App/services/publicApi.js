import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const publicApi = createApi({
  reducerPath: "publicApi",
  tagTypes: ["News"],
  baseQuery: fetchBaseQuery({
    baseUrl: supabaseUrl,
    prepareHeaders: (headers) => {
      headers.set("apikey", supabaseKey)
      headers.set("Authorization", `Bearer ${supabaseKey}`)
      headers.set("Content-Type", "application/json")
      return headers
      
    },
  }),
  endpoints: (builder) => ({
    getNews: builder.query({
      query: () => ({
        url: "/rest/v1/news?select=*&order=created_at.desc",
      }),
         providesTags: ["News"]
    }),
   createNews: builder.mutation({
      query: (data) => ({
        url: "/rest/v1/news",
        method: "POST",
        body: data
      }),
         invalidatesTags: ["News"]
    }),
     deleteNews: builder.mutation({
      query: (id) => ({
        url: `/rest/v1/news?id=eq.${id}`,
        method: "DELETE",
      }),
         invalidatesTags: ["News"]
    }),
  })
})

export const {useGetNewsQuery,useCreateNewsMutation,useDeleteNewsMutation} = publicApi    