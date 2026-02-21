import ReturnArrow from './ReturnArrow'
import CircleCheck from './CircleCheck'
import { Sparkle } from 'lucide-react'
import Calender from './Calender'
import Idea from './Idea'
import Food from './Food'
import Work from './Work'
import Sport from './Sport'
import Music from './Music'
import { ChevronDown } from 'lucide-react'
import InputArea from './InputArea'
import CreateTaskBtn from './CreateTaskBtn'
import { useState, useRef, useEffect, useMemo } from 'react'
import gsap from 'gsap'
import OptionItem from './OptionItem'
const Create = ({taskNumbers,setTaskNumbers, tasks, setTasks,selectedOption,setSelectedOption }) => {
  const modalRef = useRef(null)
  const gridRef=useRef(null)
  const currentDateRef=useRef(null)
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [modalToggle, setModalToggle] = useState(false)
  const [btnText, setBtnText] = useState('Create Task')
  const [creationText, setCreationText] = useState('')
  const iconMap = { Idea, Food, Work, Sport, Music }
  let cpyTaskNums={...taskNumbers}
  const months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
  ];
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const date = new Date()
  let month = date.getMonth();
  let year = date.getFullYear()
  const currentDate=date.getDate();
  const currentMonth = months[month];
  const firstWeekDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const dateCellsArr = []
  for (let i = 0; i < firstWeekDay; i++) {
    dateCellsArr.push(' ')
    
  }
  for (let i = 1; i <= totalDays; i++) {
    
    dateCellsArr.push(i);
  }
  const [selectedDate, setSelectedDate] = useState(currentDate)
  const [colPosition, setColPosition] = useState(null)
  useEffect(()=>{
    if(gridRef.current){
      const index=Array.from(gridRef.current.children).indexOf(currentDateRef.current);
      const col=index%7;
      setColPosition(col)
    }
  },[])
  function handleDateSelect(cell,idx){
        
        const columnCount=window.getComputedStyle(gridRef.current).gridTemplateColumns.split(' ').length ;//or just 7 simply
        // const index=Array.from(gridRef.current.children).indexOf(e.target)
        const col=idx%columnCount;
        setColPosition(col);
        setSelectedDate(cell)
        // console.log(col)
    }
  function createTask() {
    let taskTitle = title;
    let taskDesc = desc;
    let cpyTaskNums={...taskNumbers}
    let dateScheduled=selectedDate;
    let day=weekdays[colPosition]
    // console.log(day)
    if (taskTitle == '' || taskDesc == '') return
    setBtnText('Task Created ')
    setCreationText(<><Sparkle fill='#dadada' size={20} /><Sparkle fill='#dadada' size={24} /></>)
    let task = { heading: taskTitle, description: taskDesc ,dateSelected:dateScheduled,dayName:day,deleted:false,checked:false,activity:selectedOption};
    //update taskCount-->
    // let activityToUpdate=Object.keys(cpyTaskNums).find(key=>key==selectedOption)
    cpyTaskNums[selectedOption]++
    setTaskNumbers(cpyTaskNums)
    //update task arr
    let cpyTasks = [...tasks];
    cpyTasks.push(task);
    setTasks(cpyTasks);
    console.log(cpyTasks);
    setTitle('')
    setDesc('')
    setTimeout(() => {
      setBtnText('Create Task');
      setCreationText('');
    }, 1500);
  }
  
  useEffect(() => {
    if (!modalRef.current) return

    if (modalToggle) {
      gsap.to(modalRef.current, {
        display: 'flex',
        opacity: 1,
        maxHeight: '27vh',
        duration: 0.3,
        ease: 'power2.out'
      })
    } else {
      gsap.to(modalRef.current, {
        opacity: 0,
        maxHeight: 0,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          gsap.set(modalRef.current, { display: 'none' })
        }
      })
    }
  }, [modalToggle])

  return (
    <div className='flex flex-col  relative bg-gray-100 pt-3 text-black gap-4 h-screen   w-full'>
      <div className='font-medium   flex justify-between items-center py-4 px-4'>
        <ReturnArrow />
        <h2 className='text-xl'>Create Task</h2>
        <CircleCheck />
      </div>
      <div className='flex flex-col lg:flex-row  lg:justify-between gap-5 py-3 px-5 items-center bg-white text-black h-full rounded-tl-4xl'>
        <Calender currentDateRef={currentDateRef} gridRef={gridRef} currentDate={currentDate} selectedDate={selectedDate} currentMonth={currentMonth} handleDateSelect={handleDateSelect} setSelectedDate={setSelectedDate} dateCellsArr={dateCellsArr}/>

        <div className='lg:w-1/2 w-full  flex flex-col gap-3 '>

          <div onClick={() => setModalToggle(prev => !prev)} className='flex flex-col  gap-1 w-full  z-50 relative  '>

            <div className='cursor-pointer flex justify-between shadow-lg bg-gray-200 py-5 px-4 items-center rounded-xl'>

              <div className='flex gap-4 items-center'>
                <Idea />
                <h3 className='text-2xl'>{selectedOption}</h3>
              </div>
              <ChevronDown size={32} color="#7f36dc" />
            </div>

            <div id='customModalDiv' ref={modalRef} className=' hidden flex-col gap-1.5 bg-white/90 backdrop-blur-md border border-gray-200  rounded-xl  z-20 opacity-0  absolute w-full shadow-[0_10px_30px_rgba(0,0,0,0.12)] self-center top-full mt-2 max-h-[27vh]  overflow-auto'>

              {Object.entries(cpyTaskNums).map(([taskHeading,value],idx) => {
                const Icon = iconMap[taskHeading]
                return(
                <OptionItem Icon={Icon} setSelectedOption={setSelectedOption} key={idx} heading={taskHeading} value={value} />
              )})}

            </div>

          </div>
          <InputArea setTitle={setTitle} setDesc={setDesc} title={title} desc={desc} />
          <CreateTaskBtn btnText={btnText} creationText={creationText} createTask={createTask} setTitle={setTitle} setDesc={setDesc} tasks={tasks} setTasks={setTasks} title={title} desc={desc} />
        </div>
      </div>
    </div>
  )
}

export default Create
