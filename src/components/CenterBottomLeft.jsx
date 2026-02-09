import React from 'react'

const CenterBottomLeft = ({tasks}) => {
  return (
    <div className='bg-gray-100 rounded-xl h-full self-start w-full flex flex-col gap-3 p-3 '>
      <h2 className='font-sans tracking-wide text-2xl'>My Tasks</h2>
      <div className='flex flex-col gap-3 w-full'>
        
        {tasks.map((task,idx)=>(

        <div key={idx} className='bg-gray-200 py-2 px-5 rounded-2xl w-full flex justify-between'>
            <div className='flex flex-col'>

            <h5>{task.heading}</h5>
            <p className='text-xs font-light'>{task.description}</p>
            </div>
            <input type="checkbox" />
        </div>
        ))}

      </div>
    </div>
  )
}

export default CenterBottomLeft
