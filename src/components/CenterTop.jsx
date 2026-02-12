import React from 'react'

const CenterTop = ({tasks}) => {
  return (
    <div className='flex gap-3  items-center w-1/2 justify-center'>
      {tasks?tasks.map((task,idx)=>(

      <div key={idx} className='bg-purple-500 text-white  py-2 px-5 leading-tight items-center flex flex-col  rounded '>
        <h2 className='text-xl'>
            {task.dateSelected}
        </h2>
        <span className='text-xs text-gray-100 font-extralight'>{task.dayName}</span>
      </div>
      )):null}
      
    </div>
  )
}

export default CenterTop
