const CreateTaskBtn = ({creationText,btnText,createTask}) => {
  
  return (

        <button  onClick={()=>createTask()} className='cursor-pointer active:scale-95 flex justify-center gap-1 items-center shadow-lg w-full bg-[#7f36dc] text-white py-2 text-xl font-medium rounded-lg'>{btnText} {creationText}</button>

  )
}

export default CreateTaskBtn
