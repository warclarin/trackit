import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import ApplicationForm from '@/components/ApplicationForm'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { add } from '@/store/applicationsSlice'
import type { ApplicationFormValues } from '@/schemas/application'
import { Button } from '@/components/ui/button'
import EditApplicationDialog from '@/components/EditApplicationDialog'
import DeleteApplicationDialog from '@/components/DeleteApplicationDialog'

function ApplicationsListPage() {
  const [open, setOpen] = useState(false)
  const dispatch = useAppDispatch()

  const applications = useAppSelector((state) => state.applications.items)

  const handleCreate = (values: ApplicationFormValues) => {
    dispatch(add({ ...values, link: values.link || undefined }))
    setOpen(false)
  }

  return (
    <>
      <h1>Applications</h1>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button />}>Add application</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Application</DialogTitle>
          </DialogHeader>
          <ApplicationForm onSubmit={handleCreate} />
        </DialogContent>
      </Dialog>

      <ul>
        {applications.map((application) => (
          <li key={application.id}>
            {application.role} at {application.company}
            <EditApplicationDialog application={application} />
            <DeleteApplicationDialog application={application} />
          </li>
        ))}
      </ul>
    </>
  )
}

export default ApplicationsListPage
