
const InputArea = ({setTitle,setDesc,title,desc}) => {
    function handleInput(e){
        setTitle(e.target.value)
    }
    function handleText(e){
        setDesc(e.target.value);
    }
    return (
        <div className='flex flex-col  gap-2.5 w-full '>
            <input onChange={(e)=>handleInput(e)} type="text" className='py-2 px-3 border border-gray-400 rounded-md shadow-md' placeholder='Name' value={title}/>
            <textarea onChange={(e)=>handleText(e)} name="" id="" className='py-2 px-3 border border-gray-400 rounded-md shadow-md' placeholder='Task Description' value={desc}></textarea>
        </div>
    )
}

export default InputArea
