import ActivityDesc from './ActivityDesc'

const OptionItem = ({Icon,heading,value,setSelectedOption}) => {
  
  return (
    
        <div onClick={()=>setSelectedOption(heading)}  className='cursor-pointer flex  bg-gray-200 py-2 px-4 items-center rounded-xl'>
            
        <div className='flex gap-4 items-center'>
        {Icon && <Icon />}
        <ActivityDesc heading={heading} tasks={value}/> 
        </div>
        
      </div>
        
    
  )
}

export default OptionItem
