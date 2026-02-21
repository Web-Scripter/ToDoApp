import ExpandArrow from './ExpandArrow'
import ActivityDesc from './ActivityDesc'
import { Link } from 'react-router-dom'
import Idea from './Idea'
import Food from './Food'
import Work from './Work'
import Sport from './Sport'
import Music from './Music'
const ActivityList = ({taskNumbers,setSelectedActivity}) => {
  let cpyTaskNums={...taskNumbers}
  const iconMap = { Idea, Food, Work, Sport, Music }
  return (
    <div className='flex flex-col gap-3 w-full  overflow-auto'>
        {Object.entries(cpyTaskNums).map(([taskHeading,value] )=>{
          const Icon = iconMap[taskHeading]
          return(
     <Link key={taskHeading} to='/descPage' >
     <div  onClick={()=>setSelectedActivity(taskHeading)}  className='cursor-pointer flex justify-between bg-gray-200 py-5 px-4 items-center rounded-xl'>
            
        <div className='flex gap-4 items-center'>
        {  Icon && <Icon/>}
        <ActivityDesc heading={taskHeading} tasks={value}/> 
        </div>
        <ExpandArrow/>
      </div></Link>
)})}
    </div>
  )
}

export default ActivityList
