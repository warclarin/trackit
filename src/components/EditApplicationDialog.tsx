import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { useState } from 'react'
import ApplicationForm from './ApplicationForm'
import { update } from '@/store/applicationsSlice'
import type { ApplicationFormValues } from '@/schemas/application'
import type { Application } from '@/types'
import { Button } from './ui/button'
import { useAppDispatch } from '@/store/hooks'

type Props = {
  application: Application
}

function EditApplicationDialog({ application }: Props) {
  const [open, setOpen] = useState(false)
  const dispatch = useAppDispatch()

  const handleUpdate = (values: ApplicationFormValues) => {
    dispatch(
      update({ ...values, id: application.id, link: values.link || undefined }),
    )
    setOpen(false)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button />}>Edit application</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Application</DialogTitle>
          </DialogHeader>

          <ApplicationForm application={application} onSubmit={handleUpdate} />
        </DialogContent>
      </Dialog>
    </>
  )
}

export default EditApplicationDialog
