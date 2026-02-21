import Navbar from './Navbar'
import Center from './Center'

const Home = ({selectedDatesSet,tasks,taskContainer,handleTaskDiscard,handleCompletion}) => {
  return (
    <div className='bg-purple-500 h-full flex flex-col relative'>
      <Navbar tasks={tasks}/>
      <Center selectedDatesSet={selectedDatesSet} tasks={tasks} taskContainer={taskContainer}  handleTaskDiscard={handleTaskDiscard} handleCompletion={handleCompletion}/>
    </div>
  )
}

export default Home
