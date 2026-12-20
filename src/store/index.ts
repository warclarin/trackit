import { configureStore } from '@reduxjs/toolkit'
import applicationsReducer from '@/store/applicationsSlice'

export const store = configureStore({
  reducer: {
    applications: applicationsReducer,
  },
})

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store
