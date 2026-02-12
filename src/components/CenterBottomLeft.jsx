import React from 'react'

const CenterBottomLeft = ({tasks}) => {
  return (
    <div className='bg-gray-100 rounded-xl h-full self-start w-full flex flex-col gap-3 p-3 '>
      <h2 className='font-sans tracking-wide text-2xl'>My Tasks</h2>
      <div className='flex flex-col gap-3 w-full max-h-[53vh] overflow-auto'>
        
        {tasks?tasks.map((task,idx)=>(

        <div key={idx} className='bg-gray-200 py-2 px-5 rounded-2xl w-full flex justify-between'>
            <div className='flex flex-col'>

            <h5 className='text-lg'>{task.heading}</h5>
            <p className='text-md font-light'>{task.description}</p>
            </div>
            <input type="checkbox" />
        </div>
        )):null}

      </div>
    </div>
  )
}

export default CenterBottomLeft
