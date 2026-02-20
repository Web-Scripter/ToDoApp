import { MoveLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const ReturnArrow = () => {
  const navigate=useNavigate(null)
  return (
    <div>
      <MoveLeft onClick={()=>navigate(-1)} />
    </div>
  )
}

export default ReturnArrow
