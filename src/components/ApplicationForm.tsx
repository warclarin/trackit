import {
  applicationSchema,
  type ApplicationFormValues,
} from '@/schemas/application'
import type { Application } from '@/types'
import { Controller, useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from './ui/select'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from './ui/button'

type Props = {
  application?: Application // present = edit, absent = create
  onSubmit: (values: ApplicationFormValues) => void
}

const statusLabels = [
  { value: 'applied', label: 'Applied' },
  { value: 'interview', label: 'Interview' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
]

function ApplicationForm({ application, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: application
      ? { ...application, link: application.link ?? '' }
      : { role: '', company: '', dateApplied: '', status: 'applied', link: '' },
  })

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-2"
    >
      <Label htmlFor="role">Role</Label>
      <Input id="role" aria-invalid={!!errors.role} {...register('role')} />
      {errors.role && (
        <p role="alert" className="text-sm text-destructive">
          {errors.role.message}
        </p>
      )}

      <Label htmlFor="company">Company</Label>
      <Input
        id="company"
        aria-invalid={!!errors.company}
        {...register('company')}
      />
      {errors.company && (
        <p role="alert" className="text-sm text-destructive">
          {errors.company.message}
        </p>
      )}

      <Label htmlFor="dateApplied">Date Applied</Label>
      <Input
        id="dateApplied"
        type="date"
        aria-invalid={!!errors.dateApplied}
        {...register('dateApplied')}
      />
      {errors.dateApplied && (
        <p role="alert" className="text-sm text-destructive">
          {errors.dateApplied.message}
        </p>
      )}

      <Label htmlFor="status">Status</Label>
      <Controller
        name="status"
        control={control}
        render={({ field }) => (
          <Select
            items={statusLabels}
            value={field.value}
            onValueChange={field.onChange}
          >
            <SelectTrigger id="status" ref={field.ref} onBlur={field.onBlur}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusLabels.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />

      <Label htmlFor="salaryMin">Minimum Salary</Label>
      <Input
        id="salaryMin"
        type="number"
        aria-invalid={!!errors.salaryMin}
        {...register('salaryMin', { valueAsNumber: true, deps: ['salaryMax'] })}
      />
      {errors.salaryMin && (
        <p role="alert" className="text-sm text-destructive">
          {errors.salaryMin.message}
        </p>
      )}

      <Label htmlFor="salaryMax">Maximum Salary</Label>
      <Input
        id="salaryMax"
        type="number"
        aria-invalid={!!errors.salaryMax}
        {...register('salaryMax', { valueAsNumber: true })}
      />
      {errors.salaryMax && (
        <p role="alert" className="text-sm text-destructive">
          {errors.salaryMax.message}
        </p>
      )}

      <Label htmlFor="link">Link</Label>
      <Input id="link" aria-invalid={!!errors.link} {...register('link')} />
      {errors.link && (
        <p role="alert" className="text-sm text-destructive">
          {errors.link.message}
        </p>
      )}

      <Button type="submit" className="mt-4">
        {application ? 'Update Application' : 'Create Application'}
      </Button>
    </form>
  )
}

export default ApplicationForm
