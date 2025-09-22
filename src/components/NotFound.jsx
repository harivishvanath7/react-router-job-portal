import { useNavigate } from "react-router-dom"

const NotFound = () => {

  const navigate = useNavigate();

  return (
    <div>
      <h2>404 | The Page you are looking for is Not Found!!</h2>
      <button onClick={() => navigate('/')}>Go to Home</button>
    </div>
  )
}

export default NotFound
