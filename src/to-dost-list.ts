
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

type Todo = {
  id: number;
  name: string;
  description: string;
  userId: number;
  priority: string;
  dueDate: string;
  isCompleted: boolean;
  createdAt?: string;
  updatedAt?: string;
};

type TodosResponse = {
  data: Todo[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

export const todoList = createApi({
  reducerPath: 'todos',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://to-dos-api.softclub.tj/api/todos',
  }),

  tagTypes: ['Todos'],

  endpoints: (builder) => ({
    getUser: builder.query<TodosResponse, null>({
      query: () => '',
      providesTags: ['Todos'],
    }),

    deleteUser: builder.mutation<null, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todos'],
    }),

    addUser: builder.mutation<Todo, FormData>({
      query: (formData) => ({
        url: '',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Todos'],
    }),
  }),
});



export const {
  useGetUserQuery,
  useDeleteUserMutation,
  useAddUserMutation,
} = todoList;



export const user = createApi({
  reducerPath: 'users',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://to-dos-api.softclub.tj/api/users',
  }),

  tagTypes: ['Todos'],

  endpoints: (builder) => ({
    getUsers: builder.query<TodosResponse, null>({
      query: () => '',
      providesTags: ['Todos'],
    }),
  }),
});



export const {
  useGetUsersQuery
} = user;
