import { Alert } from 'react-bootstrap'

const ErrorMessage = ({ message }) => {
  return (
    <Alert variant="danger" className="text-center">
      <Alert.Heading>Oops! Something went wrong</Alert.Heading>
      <p>{message || 'Failed to load recipes. Please try again later.'}</p>
    </Alert>
  )
}

export default ErrorMessage