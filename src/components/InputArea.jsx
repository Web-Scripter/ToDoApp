
const InputArea = ({setTitle,setDesc,title,desc}) => {
    function handleInput(e){
        setTitle(e.target.value)
    }
    function handleText(e){
        setDesc(e.target.value);
    }
    return (
        <div className='flex flex-col  gap-2.5 w-full '>
            <div className="flex gap-1 items-center justify-between">

            <input onChange={(e)=>handleInput(e)} type="text" className='w-full py-2 px-3 border border-gray-400 rounded-md shadow-md' placeholder='Name' value={title}/> 
            
            </div>
            <textarea onChange={(e)=>handleText(e)} name="" id="" className='py-2 px-3 border border-gray-400 rounded-md shadow-md' placeholder='Task Description' value={desc}></textarea>
        </div>
    )
}

export default InputArea
