import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const authApi = createApi({
  reducerPath: "authApi",
  tagTypes: ["Users"],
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
    logIn: builder.mutation({
      query: (data) => ({
        url: "/auth/v1/token?grant_type=password",
        method: "POST",
        body: data
      })
    }),
    checkUser: builder.query({
      query: (id) => ({
        url: `/rest/v1/profiles?id=eq.${id}&select=*`,
      })
    }),
    getUsers: builder.query({
      query: () => `/rest/v1/profiles`,
      providesTags: ["Users"]
    }),
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/rest/v1/profiles?id=eq.${id}`,
        method: "DELETE"
      }),
      invalidatesTags: ["Users"]
    }),
    register: builder.mutation({
      query: ({ email, password, full_name,phone,class_name}) => ({
        url: "/auth/v1/signup",
        method: "POST",
        body: {
          email,
          password,
          data: { full_name,phone,class_name}
        }
      })
    })  
  })
})

export const { useLogInMutation, useRegisterMutation, useLazyCheckUserQuery, useGetUsersQuery, useDeleteUserMutation } = authApi    