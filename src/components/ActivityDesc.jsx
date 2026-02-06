import React from 'react'

const ActivityDesc = ({heading,tasks}) => {
  return (
    <div className='flex flex-col leading-tight'>
            <h3 className='text-2xl '>{heading}</h3>
            <p className='text-gray-500'>{tasks} tasks</p>
        </div>
  )
}

export default ActivityDesc
