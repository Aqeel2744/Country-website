
import { useRouteError } from 'react-router-dom'

const ErrorPage = () => {
    const error = useRouteError();
  return (
    <div>
        {/* {error && {error.data}} */}
    </div>
  )
}

export default ErrorPage