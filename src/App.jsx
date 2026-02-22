import Activity from './components/Activity'
import Create from './components/Create'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import { useEffect, useRef, useState } from 'react'
import CompletedPage from './components/CompletedPage'
import DescriptiveDisplay from './components/DescriptiveDisplay'

const App = () => {
  const taskContainer = useRef(null)
  const [tasks, setTasks] = useState([])
  const [completedTasks, setCompletedTasks] = useState([])
  const [checkedOptions, setCheckedOptions] = useState([[...tasks].forEach(task => task.checked)])
  const [selectedOption, setSelectedOption] = useState('Idea')
  const [selectedActivity, setSelectedActivity] = useState(null)
  const [taskNumbers, setTaskNumbers] = useState({'Idea':0,'Food':0,'Work':0,'Sport':0,'Music':0})  
  //handle task deletion
  function handleTaskDiscard(idx) {
    let cpyTasks = [...tasks]
    let cpyTaskNums={...taskNumbers}
    const deleteElemIndex = idx;
    cpyTasks[deleteElemIndex].deleted = true
    cpyTaskNums[cpyTasks[deleteElemIndex].activity]>0?cpyTaskNums[cpyTasks[deleteElemIndex].activity]--:0
    cpyTasks = cpyTasks.filter(task => task.deleted != true)
    setTasks(cpyTasks);
    setTaskNumbers(cpyTaskNums)
  }
  function handleCompletion(e, idx) {
    console.log(e.target)
    let cpyCompTasks = [...completedTasks]
    let cpyTasks = [...tasks]
    let cpyTaskNums={...taskNumbers}
    let updatedOptions = [...checkedOptions]
    cpyTasks[idx].checked = !cpyTasks[idx].checked
    cpyTasks[idx].checked?cpyCompTasks.push(cpyTasks[idx]):null
    cpyTaskNums[cpyTasks[idx].activity]>0?cpyTaskNums[cpyTasks[idx].activity]--:0;
    setTimeout(() => {
      cpyTasks = cpyTasks.filter(task => task.checked != true)
      setTasks(cpyTasks);
    }, 500);
    setCheckedOptions(updatedOptions);
    setCompletedTasks(cpyCompTasks);
    setTaskNumbers(cpyTaskNums);
  }
  function handleDescDisplay(elem){
    console.log(elem)
    
  }
  useEffect(() => {
    let myTasks = JSON.parse(localStorage.getItem('myTasks')) || []
    let myCompletedTasks = JSON.parse(localStorage.getItem('myCompletedTasks')) || []
    let getTaskNumbers=JSON.parse(localStorage.getItem('taskNumbersData')) || {'Idea':0,'Food':0,'Work':0,'Sport':0,'Music':0}
    if (myTasks === null) localStorage.setItem('myTasks', JSON.stringify([]));
    setTasks(myTasks);
    if (myCompletedTasks === null) localStorage.setItem('myCompletedTasks', JSON.stringify([]));
    setCompletedTasks(myCompletedTasks)
    if (getTaskNumbers === null) localStorage.setItem('taskNumbersData', JSON.stringify({'Idea':0,'Food':0,'Work':0,'Sport':0,'Music':0}));
    setTaskNumbers(getTaskNumbers)
  }, [])

  useEffect(() => {
    let cpyTasks = [...tasks]
    let cpyCompTasks = [...completedTasks]
    let cpyTaskNums={...taskNumbers}
    localStorage.setItem('myTasks', JSON.stringify(cpyTasks));
    localStorage.setItem('myCompletedTasks', JSON.stringify(cpyCompTasks));
    localStorage.setItem('taskNumbersData', JSON.stringify(cpyTaskNums));
  }, [tasks, completedTasks,taskNumbers])

  return (
    <div className='bg-purple-500 h-screen flex flex-col relative'>

      <Routes>
        <Route path='/' element={<Home  tasks={tasks} taskContainer={taskContainer} handleTaskDiscard={handleTaskDiscard} handleCompletion={handleCompletion} />} />
        <Route path='/activity' element={<Activity taskNumbers={taskNumbers} setTaskNumbers={setTaskNumbers} selectedActivity={selectedActivity} setSelectedActivity={setSelectedActivity} handleDescDisplay={handleDescDisplay} />} />
        <Route path='/create' element={<Create  taskNumbers={taskNumbers} setTaskNumbers={setTaskNumbers} setSelectedOption={setSelectedOption} selectedOption={selectedOption} tasks={tasks} setTasks={setTasks} />} />
        <Route path='/completed' element={<CompletedPage completedTasks={completedTasks} />} />
        <Route path='/descPage' element={<DescriptiveDisplay selectedActivity={selectedActivity} tasks={tasks}/>}/>
      </Routes>
    </div>
  )
}

export default App
