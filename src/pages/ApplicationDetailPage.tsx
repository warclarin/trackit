import { useParams } from 'react-router'

function ApplicationDetailPage() {
  const params = useParams()
  return <h1>Application Detail {params.id}</h1>
}

export default ApplicationDetailPage
