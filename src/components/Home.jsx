import Navbar from './Navbar'
import Center from './Center'

const Home = ({selectedDatesSet,tasks,taskContainer,handleTaskDiscard,handleCompletion}) => {
  return (
    <div className='bg-[#7f36dc] h-full flex flex-col relative'>
      <Navbar tasks={tasks}/>
      <Center selectedDatesSet={selectedDatesSet} tasks={tasks} taskContainer={taskContainer}  handleTaskDiscard={handleTaskDiscard} handleCompletion={handleCompletion}/>
    </div>
  )
}

export default Home
