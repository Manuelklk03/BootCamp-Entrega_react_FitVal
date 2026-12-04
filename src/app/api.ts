import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { GymClass, User } from "./types";

export const api = createApi({
  reducerPath: "api", // dónde se guarda la caché en el store
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL, // de momento, http://localhost:3001
  }),
  tagTypes: ["Class"],
  endpoints: (builder) => ({
    // GET /classes o GET /classes?activity:contains=yoga
    // <lo que devuelve, lo que recibe>: devuelve un array de clases, recibe el texto a buscar
    getClasses: builder.query<GymClass[], string>({
      query: (activity) =>
        activity ? `/classes?activity:contains=${encodeURIComponent(activity)}` : "/classes",
      providesTags: ["Class"],
    }),

    getClass: builder.query<GymClass, string>({
      query: (id) => `/classes/${encodeURIComponent(id)}`,
      providesTags: ["Class"],
    }),
    getMe: builder.query<User, string>({
      query: (token) => `/users/${encodeURIComponent(token.replace("token-fake-", ""))}`,
      transformResponse: (response: User) => {
        const { id, email, role } = response;
        return { id, email, role };
      },
    }),
    register: builder.mutation<User, { email: string; password: string }>({
      query: (body) => ({ url: "/users", method: "POST", body: { ...body, role: "member" } }),
      transformResponse: (response: User) => {
        const { id, email, role } = response;
        return { id, email, role };
      },
    }),
  }),
});

export const {
  useGetClassesQuery,
  useGetClassQuery,
  useGetMeQuery,
  useLazyGetMeQuery,
  useRegisterMutation,
} = api;
