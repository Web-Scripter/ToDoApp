import { MoveLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

const ReturnArrow = () => {
  
  return (
    <div>
     <Link className='cursor-pointer' aria-label='Go back' to='/'> <MoveLeft /></Link>
    </div>
  )
}

export default ReturnArrow
