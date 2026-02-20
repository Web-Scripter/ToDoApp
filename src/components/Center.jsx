import React from 'react'
import CenterTop from './CenterTop'
import CenterBottomLeft from './CenterBottomLeft'
import CenterBottomRight from './CenterBottomRight'

const Center = ({tasks,taskContainer,handleTaskDiscard,handleCompletion}) => {
  return (
    <div className='flex flex-col gap-4 py-3 px-5 items-center bg-white text-black h-full rounded-tl-4xl'>
      <CenterTop tasks={tasks}/>
      
      <CenterBottomLeft taskContainer={taskContainer} tasks={tasks}  handleCompletion={handleCompletion} handleTaskDiscard={handleTaskDiscard}/>
      
    </div>
  )
}

export default Center
