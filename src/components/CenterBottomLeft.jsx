import { Trash2 } from 'lucide-react'
import React, { useState } from 'react'

const CenterBottomLeft = ({tasks,taskContainer,handleTaskDiscard,handleCompletion}) => {
  const [displayTrash, setDisplayTrash] = useState(false)
  
  return (
    <div className='bg-gray-100 rounded-xl h-full self-start w-full flex flex-col gap-3 p-3 '>
      <h2 className='font-sans tracking-wide text-2xl'>My Tasks</h2>
      <div ref={taskContainer} className='taskContainer flex flex-col gap-3 w-full max-h-[53vh] overflow-auto'>
        
        {tasks?tasks.map((task,idx)=>(

        <div onMouseEnter={()=>setDisplayTrash(true)} onMouseLeave={()=>setDisplayTrash(false)} key={idx} className='bg-gray-200 py-2 px-5 rounded-2xl w-full flex justify-between'>
            <div className='flex flex-col'>

            <h5 className='text-lg'>{task.heading}</h5>
            <p className='text-md font-light'>{task.description}</p>
            </div>
            <div className='flex gap-4 items-center'>
            <Trash2 onClick={()=>handleTaskDiscard(idx)} color='#7f36dc' className={displayTrash?`block`: `hidden`} />
            <input type="checkbox" checked={task.checked} onChange={(e)=>handleCompletion(e,idx)}/>

            </div>
        </div>
        )):null}

      </div>
    </div>
  )
}

export default CenterBottomLeft
