import React from 'react'
import ActivityDesc from './ActivityDesc'

const OptionItem = ({elem,setSelectedOption}) => {
  return (
    
    
        <div onClick={()=>setSelectedOption(elem.heading)} key={elem.id} className='cursor-pointer flex  bg-gray-200 py-2 px-4 items-center rounded-xl'>
            
        <div className='flex gap-4 items-center'>
        <elem.svg />
        <ActivityDesc heading={elem.heading} tasks={elem.tasks}/> 
        </div>
        
      </div>
        
    
  )
}

export default OptionItem
