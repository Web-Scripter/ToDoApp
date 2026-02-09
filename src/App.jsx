import Navbar from './components/Navbar'
import Center from './components/Center'
import Activity from './components/Activity'
import Create from './components/Create'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import {useEffect, useState} from 'react'

const App = () => {

  const [tasks, setTasks] = useState([])

  useEffect(()=>{
    let myTasks=JSON.parse(localStorage.getItem('myTasks'))||[]
    if(myTasks===null) localStorage.setItem('myTasks',JSON.stringify([]));
    setTasks(myTasks);
  },[])

  useEffect(()=>{
    let cpyTasks=[...tasks]
    localStorage.setItem('myTasks',JSON.stringify(cpyTasks));
  },[tasks])
  
  return (
    <div className='bg-purple-500 h-screen flex flex-col relative'>
     
     <Routes>
      <Route path='/' element={<Home tasks ={tasks} />}/>
      <Route path='/activity' element={<Activity/>}/>
      <Route path='/create' element={<Create tasks={tasks} setTasks={setTasks} />}/>
     </Routes>
    </div>
  )
}

export default App
