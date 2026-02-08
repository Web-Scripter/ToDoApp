import ReturnArrow from './ReturnArrow'
import CircleCheck from './CircleCheck'
import Calender from './Calender'
import LightBulb from './LightBulb'
import { ChevronDown } from 'lucide-react'
const Create = () => {
  return (
    <div className='flex flex-col  relative bg-gray-100 pt-3 text-black gap-4 h-screen   w-full'>
      <div className='font-medium   flex justify-between items-center py-4 px-4'>
        <ReturnArrow />
        <h2 className='text-xl'>Create Task</h2>
        <CircleCheck />
      </div>
      <div className='flex flex-col lg:flex-row border-2 lg:justify-between gap-5 py-3 px-5 items-center bg-white text-black h-full rounded-tl-4xl'>
        <Calender />

      <div className='lg:w-1/2 w-full flex flex-col gap-3 '>

        <div className='flex flex-col  gap-1 w-full  z-50 relative  '>

          <div className='cursor-pointer flex justify-between shadow-lg bg-gray-200 py-5 px-4 items-center rounded-xl'>

            <div className='flex gap-4 items-center'>
              <LightBulb />
              <h3 className='text-2xl'>Idea</h3>
            </div>
          <ChevronDown size={32} color="#7f36dc" />
          </div>

          <div className='hidden flex-col gap-1.5 bg-gray-600  rounded-xl  z-20 opacity-0  absolute w-[95%] shadow-lg self-center top-full mt-2 max-h-[25vh]  overflow-auto'>

            <div className='cursor-pointer flex justify-between bg-gray-200  py-2 px-4 items-center rounded-xl'>
            <div className='flex gap-4 items-center'>
              <LightBulb />
              <h3 className='text-2xl'>Idea</h3>
            </div>
          <ChevronDown size={32} color="#7f36dc" />
          </div>
            <div className='cursor-pointer flex justify-between bg-gray-200 py-2 px-4 items-center rounded-xl'>
            <div className='flex gap-4 items-center'>
              <LightBulb />
              <h3 className='text-2xl'>Idea</h3>
            </div>
          <ChevronDown size={32} color="#7f36dc" />
          </div>
            <div className='cursor-pointer flex justify-between bg-gray-200 py-2 px-4 items-center rounded-xl'>
            <div className='flex gap-4 items-center'>
              <LightBulb />
              <h3 className='text-2xl'>Idea</h3>
            </div>
          <ChevronDown size={32} color="#7f36dc" />
          </div>
            <div className='cursor-pointer flex justify-between bg-gray-200 py-2 px-4 items-center rounded-xl'>
            <div className='flex gap-4 items-center'>
              <LightBulb />
              <h3 className='text-2xl'>Idea</h3>
            </div>
          <ChevronDown size={32} color="#7f36dc" />
          </div>
            <div className='cursor-pointer flex justify-between bg-gray-200 py-2 px-4 items-center rounded-xl'>
            <div className='flex gap-4 items-center'>
              <LightBulb />
              <h3 className='text-2xl'>Idea</h3>
            </div>
          <ChevronDown size={32} color="#7f36dc" />
          </div>
          </div>

        </div>
        <div className='flex flex-col  gap-2.5 w-full '>

        <input type="text" className='py-2 px-3 border border-gray-400 rounded-md shadow-md' placeholder='Name'/>
        <textarea name="" id="" className='py-2 px-3 border border-gray-400 rounded-md shadow-md' placeholder='Task Description'></textarea>
        </div>
        <button className='w-full bg-purple-800 text-white py-2 text-xl rounded-lg'>Create Task</button>
      </div>
      </div>
    </div>
  )
}

export default Create
