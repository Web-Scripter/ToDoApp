import React from 'react'

const CreateTaskBtn = ({title,setTitle,setDesc,desc,tasks,setTasks}) => {
  function createTask(){
    let task={heading:title,description:desc};
    let cpyTasks=[...tasks];
    cpyTasks.push(task);
    setTasks(cpyTasks);
    console.log(cpyTasks);
    setTitle('')
    setDesc('')
  }
  return (

        <button onClick={()=>createTask()} className='w-full bg-purple-800 text-white py-2 text-xl rounded-lg'>Create Task</button>

  )
}

export default CreateTaskBtn
