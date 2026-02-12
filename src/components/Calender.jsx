import React, { } from 'react'

const Calender = ({currentDate,currentDateRef,gridRef,currentMonth,dateCellsArr,handleDateSelect,selectedDate}) => {
     

  

  
    
    return (
        <div className='flex flex-col items-center lg:w-1/2 gap-2.5'>
            <div className='bg-black text-white rounded py-2 px-2.5 w-max'>{currentMonth}</div>
            <div className='days-grid grid grid-cols-7 place-items-center gap-3 text-gray-500 font-medium mb-3'>
                <div>Su</div>
                <div>Mo</div>
                <div>Tu</div>
                <div>We</div>
                <div>Th</div>
                <div>Fr</div>
                <div>Sa</div>
            </div>
            <div ref={gridRef} className='grid gap-3 text-lg grid-cols-7 place-items-center  tracking-widest'>
                {dateCellsArr.map((cell, idx) => {
                    if (cell === ' ') {
                        return <div key={idx}></div>
                    }
                    return (
                        <div onClick={()=>handleDateSelect(cell,idx)} ref={cell===currentDate?currentDateRef:null} key={idx} className={`cursor-pointer ${cell < currentDate  ? ('text-gray-400 pointer-events-none' ) : 'text-black'} ${cell==currentDate?'bg-black text-white text-sm rounded-full p-1' : null} ${(cell==selectedDate && cell!=currentDate)?'bg-purple-700 text-white text-sm rounded-full p-1':null}`}  >{cell}</div>
                    )
                })}

            </div>
        </div>
    )
}

export default Calender
