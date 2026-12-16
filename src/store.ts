import { configureStore } from '@reduxjs/toolkit'
import counterSlice from './todo'
import { todoList, user } from './to-dost-list'

export const store = configureStore({
  reducer: {
    todo: counterSlice,
    [todoList.reducerPath]: todoList.reducer,
    [user.reducerPath]: user.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todoList.middleware).concat(user.middleware)
  
})

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store