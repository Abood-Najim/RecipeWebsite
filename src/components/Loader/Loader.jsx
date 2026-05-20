import { Spinner } from 'react-bootstrap'

const Loader = () => {
  return (
    <div className="text-center py-5">
      <Spinner animation="border" variant="warning" role="status" style={{ width: '3rem', height: '3rem' }}>
        <span className="visually-hidden">Loading...</span>
      </Spinner>
      <p className="mt-3 text-muted">Loading recipes...</p>
    </div>
  )
}

export default Loader