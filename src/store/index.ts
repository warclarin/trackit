import { configureStore } from '@reduxjs/toolkit'
import applicationsReducer from '@/store/applicationsSlice'
import { loadApplications, saveApplications } from '@/store/storage'

export const store = configureStore({
  reducer: {
    applications: applicationsReducer,
  },
  preloadedState: {
    applications: loadApplications(),
  },
})

store.subscribe(() => {
  saveApplications(store.getState().applications)
})

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store
