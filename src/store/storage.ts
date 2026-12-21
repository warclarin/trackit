import type { ApplicationsState } from '@/store/applicationsSlice'

const STORAGE_KEY = 'trackit:applications'

export function loadApplications(): ApplicationsState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    return saved ? JSON.parse(saved) : { items: [] }
  } catch {
    return { items: [] }
  }
}

export function saveApplications(state: ApplicationsState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (error) {
    console.error('Could not save applications to localStorage', error)
  }
}
