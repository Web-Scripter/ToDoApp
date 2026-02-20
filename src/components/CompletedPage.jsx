import ReturnArrow from "./ReturnArrow"

const CompletedPage = ({completedTasks}) => {
  return (
    <div className='flex flex-col relative bg-white py-2 px-5 text-black gap-4 h-screen   w-full'>
      <div className='font-medium  flex justify-between items-end'>        
            <ReturnArrow/>
            <h2 className='text-2xl '>Completed Tasks</h2>
        </div>
      <div className=' flex flex-col gap-3 w-full max-h-[90vh] overflow-auto'>
        {completedTasks?completedTasks.map((cTask,idx)=>(
             <div  key={idx} className='bg-gray-200 py-2 px-5 rounded-2xl w-full flex justify-between'>
            <div className='flex flex-col'>

            <h5 className='text-lg'>{cTask.heading}</h5>
            <p className='text-md font-light'>{cTask.description}</p>
            </div>
            </div>
        )):null}
      </div>
    </div>
  )
}

export default CompletedPage
