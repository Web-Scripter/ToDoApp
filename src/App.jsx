import Navbar from './components/Navbar'
import Center from './components/Center'
import Activity from './components/Activity'
import Create from './components/Create'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import { useEffect, useRef, useState } from 'react'
import CompletedPage from './components/CompletedPage'
import DescriptiveDisplay from './components/DescriptiveDisplay'
import ActivityData from './activityData'

const App = () => {
  const taskContainer = useRef(null)
  const [tasks, setTasks] = useState([])
  const [completedTasks, setCompletedTasks] = useState([])
  const [checkedOptions, setCheckedOptions] = useState([[...tasks].forEach(task => task.checked)])
  const [selectedOption, setSelectedOption] = useState('Idea')
  const [selectedActivity, setSelectedActivity] = useState(null)

  //handle task deletion
  function handleTaskDiscard(idx) {
    let cpyTasks = [...tasks]
    const deleteElemIndex = idx;
    cpyTasks[deleteElemIndex].deleted = true
    cpyTasks = cpyTasks.filter(task => task.deleted != true)
    setTasks(cpyTasks);
  }
  function handleCompletion(e, idx) {
    console.log(e.target)
    let cpyCompTasks = [...completedTasks]
    let cpyTasks = [...tasks]
    let updatedOptions = [...checkedOptions]
    cpyTasks[idx].checked = !cpyTasks[idx].checked
    cpyTasks[idx].checked?cpyCompTasks.push(cpyTasks[idx]):null
    setTimeout(() => {
      cpyTasks = cpyTasks.filter(task => task.checked != true)
      setTasks(cpyTasks);
    }, 500);
    setCheckedOptions(updatedOptions);
    setCompletedTasks(cpyCompTasks);

  }
  function handleDescDisplay(elem){
    console.log(elem)
    setSelectedActivity(elem.heading)
  }
  useEffect(() => {
    let myTasks = JSON.parse(localStorage.getItem('myTasks')) || []
    let myCompletedTasks = JSON.parse(localStorage.getItem('myCompletedTasks')) || []
    if (myTasks === null) localStorage.setItem('myTasks', JSON.stringify([]));
    setTasks(myTasks);
    if (myCompletedTasks === null) localStorage.setItem('myCompletedTasks', JSON.stringify([]));
    setCompletedTasks(myCompletedTasks)
  }, [])

  useEffect(() => {
    let cpyTasks = [...tasks]
    let cpyCompTasks = [...completedTasks]
    localStorage.setItem('myTasks', JSON.stringify(cpyTasks));
    localStorage.setItem('myCompletedTasks', JSON.stringify(cpyCompTasks));
  }, [tasks, completedTasks])

  return (
    <div className='bg-purple-500 h-screen flex flex-col relative'>

      <Routes>
        <Route path='/' element={<Home tasks={tasks} taskContainer={taskContainer} handleTaskDiscard={handleTaskDiscard} handleCompletion={handleCompletion} />} />
        <Route path='/activity' element={<Activity selectedActivity={selectedActivity} setSelectedActivity={setSelectedActivity} handleDescDisplay={handleDescDisplay} />} />
        <Route path='/create' element={<Create setSelectedOption={setSelectedOption} selectedOption={selectedOption} tasks={tasks} setTasks={setTasks} />} />
        <Route path='/completed' element={<CompletedPage completedTasks={completedTasks} />} />
        <Route path='/descPage' element={<DescriptiveDisplay selectedActivity={selectedActivity} tasks={tasks}/>}/>
      </Routes>
    </div>
  )
}

export default App
