
const CenterTop = ({tasks}) => {
  const uniqueDates = Array.from(
  new Map(tasks.map(task => [task.dateSelected, task.dayName]))
);
  
  return (
    <div className='flex gap-3 items-center justify-start overflow-x-auto overflow-y-hidden max-w-[80vw]'>
      {uniqueDates.map(([date, dayName]) => (
  <div key={date} className="bg-purple-500 text-white py-2 px-5 rounded">
    <h2 className="text-xl">{date}</h2>
    <span className="text-xs text-gray-100">{dayName}</span>
  </div>
))}
      
    </div>
  )
}

export default CenterTop
