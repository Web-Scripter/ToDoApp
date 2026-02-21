import { MoveLeft } from 'lucide-react'
import {  useNavigate } from 'react-router-dom'

const ReturnArrow = () => {
  const navigate=useNavigate(null)
  return (
    <div className='cursor-pointer'>
      <MoveLeft onClick={()=>navigate(-1)} />
    </div>
  )
}

export default ReturnArrow
