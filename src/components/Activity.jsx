import CircleCheck from './CircleCheck'
import ReturnArrow from './ReturnArrow'
import ActivityHeader from './ActivityHeader'
import ActivityList from './ActivityList'
import PlusIcon from './PlusIcon'
import { Link } from 'react-router-dom'
const Activity = ({taskNumbers, setTaskNumbers,handleDescDisplay,setSelectedActivity,selectedActivity}) => {
  return (
    <div className='flex flex-col relative bg-white py-2 px-5 text-black gap-4 h-screen   w-full'>

    <div className='font-medium  flex justify-between items-center'>        
            <ReturnArrow/>
            <h2 className='text-xl'>Activity</h2>
            <Link to='/completed'> <CircleCheck/></Link>
        </div>
        <div className='flex flex-col gap-4 py-3 overflow-auto items-center bg-white text-black h-full '>
        
        <ActivityHeader/>
        <ActivityList taskNumbers={taskNumbers} setTaskNumbers={setTaskNumbers} selectedActivity={selectedActivity} setSelectedActivity={setSelectedActivity} handleDescDisplay={handleDescDisplay}/>
        </div>
        <Link to='/create'><PlusIcon/></Link>
    </div>
  )
}

export default Activity
