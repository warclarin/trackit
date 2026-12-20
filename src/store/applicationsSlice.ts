import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'
import type { Application, ApplicationStatus } from '@/types'

export interface ApplicationsState {
  items: Application[]
}

const initialState: ApplicationsState = { items: [] }

export const applicationsSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    add: {
      reducer: (state, action: PayloadAction<Application>) => {
        state.items.push(action.payload)
      },
      prepare: (application: Omit<Application, 'id'>) => ({
        payload: { ...application, id: nanoid() },
      }),
    },
    update: (state, action: PayloadAction<Application>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id,
      )
      if (index !== -1) {
        state.items[index] = action.payload
      }
    },
    remove: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    changeStatus: (
      state,
      action: PayloadAction<{ id: string; status: ApplicationStatus }>,
    ) => {
      const application = state.items.find(
        (item) => item.id === action.payload.id,
      )
      if (application) application.status = action.payload.status
    },
  },
})

export const { add, update, remove, changeStatus } = applicationsSlice.actions

export default applicationsSlice.reducer
