export type ApplicationStatus = 'applied' | 'interview' | 'offer' | 'rejected'

export type Application = {
  id: string
  role: string
  company: string
  dateApplied: string
  status: ApplicationStatus
  salaryMin: number
  salaryMax: number
  link?: string
}
