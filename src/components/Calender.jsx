import React from 'react'

const Calender = () => {
    const months = [
        'January', 'February', 'March', 'April',
        'May', 'June', 'July', 'August',
        'September', 'October', 'November', 'December'
    ];
    const date = new Date()
    let month = date.getMonth();
    let year = date.getFullYear()
    const currentDate=date.getDate();
    const currentMonth = months[month]
    const firstWeekDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    console.log(firstWeekDay, totalDays)
    let dateCellsArr = []
    for (let i = 0; i < firstWeekDay; i++) {
        dateCellsArr.push(' ')
    }
    for (let i = 1; i <= totalDays; i++) {
        
        dateCellsArr.push(i);
    }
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
            <div className='grid gap-3 text-lg grid-cols-7 place-items-center  tracking-widest'>
                {dateCellsArr.map((cell, idx) => {
                    if(cell===' '){
                        return <div key={idx}></div>
                    }
                    return(
                        <div key={idx} className={cell<currentDate?'text-gray-400':'text-black' }  >{cell}</div>
                    )
                })}

            </div>
        </div>
    )
}

export default Calender
