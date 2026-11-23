const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const timeSlots = [
  '08:00 - 09:30',
  '09:30 - 10:00',
  '10:00 - 11:30',
  '11:30 - 12:00',
  '12:00 - 13:30',
  '13:30 - 14:00',
  '14:00 - 15:30',
];

// Dummy schedule data. 'null' means free period/break.
const schedule: Record<string, Record<string, { subject: string; class: string; room: string } | null>> = {
  '08:00 - 09:30': {
    Monday: { subject: 'Mathematics', class: 'SS2 A', room: 'Room 12' },
    Tuesday: { subject: 'Further Maths', class: 'SS2 A', room: 'Room 12' },
    Wednesday: { subject: 'Physics', class: 'SS1 A', room: 'Lab 2' },
    Thursday: { subject: 'Mathematics', class: 'SS2 B', room: 'Room 14' },
    Friday: { subject: 'Mathematics', class: 'SS2 A', room: 'Room 12' },
  },
  '09:30 - 10:00': {
    Monday: null, Tuesday: null, Wednesday: null, Thursday: null, Friday: null, // Break
  },
  '10:00 - 11:30': {
    Monday: { subject: 'Physics', class: 'SS1 B', room: 'Lab 2' },
    Tuesday: { subject: 'Mathematics', class: 'SS1 A', room: 'Room 12' },
    Wednesday: { subject: 'Mathematics', class: 'SS2 A', room: 'Room 12' },
    Thursday: { subject: 'Further Maths', class: 'SS2 A', room: 'Room 12' },
    Friday: { subject: 'Further Maths', class: 'SS2 B', room: 'Room 14' },
  },
  '11:30 - 12:00': {
    Monday: null, Tuesday: null, Wednesday: null, Thursday: null, Friday: null, // Break
  },
  '12:00 - 13:30': {
    Monday: { subject: 'Further Maths', class: 'SS2 B', room: 'Room 14' },
    Tuesday: null,
    Wednesday: { subject: 'Physics', class: 'SS1 A', room: 'Lab 2' },
    Thursday: { subject: 'Mathematics', class: 'SS1 A', room: 'Room 12' },
    Friday: { subject: 'Mathematics', class: 'SS2 B', room: 'Room 14' },
  },
  '13:30 - 14:00': {
    Monday: null, Tuesday: null, Wednesday: null, Thursday: null, Friday: null, // Lunch
  },
  '14:00 - 15:30': {
    Monday: null,
    Tuesday: { subject: 'Physics', class: 'SS1 A', room: 'Lab 2' },
    Wednesday: null,
    Thursday: null,
    Friday: null,
  },
};

// Helper to determine if a cell is the current live class (just for UI flair)
const isCurrentTimeSlot = (time: string) => time === '10:00 - 11:30';
const isToday = (day: string) => day === 'Wednesday';

export default function TeacherTimetableGrid() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          
          {/* Header Row (Days) */}
          <div className="grid grid-cols-[100px_repeat(5,1fr)] border-b border-[#E6E9F0] bg-[#F8F9FA]">
            <div className="p-3 text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Time</div>
            {days.map(day => (
              <div 
                key={day} 
                className={`p-3 text-center text-[12px] font-bold border-l border-[#E6E9F0] ${
                  isToday(day) ? 'bg-[#F0F4FF] text-[#2F5BEA]' : 'text-[#5B6475]'
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Body Rows (Time Slots) */}
          {timeSlots.map((time, index) => {
            const isBreak = time.includes('09:30') || time.includes('11:30') || time.includes('13:30');
            const isLive = isCurrentTimeSlot(time);

            return (
              <div 
                key={time} 
                className={`grid grid-cols-[100px_repeat(5,1fr)] border-b border-[#E6E9F0] last:border-b-0 ${
                  isBreak ? 'bg-[#FAFBFC]' : 'bg-white'
                }`}
              >
                {/* Time Column */}
                <div className={`flex items-center justify-center p-2 text-[11px] font-bold ${
                  isLive ? 'text-[#2F5BEA]' : 'text-[#8A94A6]'
                }`}>
                  {time}
                </div>

                {/* Day Cells */}
                {days.map(day => {
                  const cellData = schedule[time]?.[day];

                  return (
                    <div 
                      key={day} 
                      className={`min-h-[80px] border-l border-[#E6E9F0] p-2 flex flex-col justify-center ${
                        isToday(day) && !isBreak ? 'bg-[#F8F9FE]' : ''
                      }`}
                    >
                      {isBreak ? (
                        <div className="flex h-full items-center justify-center">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C9D1E3]">Break</span>
                        </div>
                      ) : cellData ? (
                        <div className={`rounded-lg border p-2.5 ${
                          isLive && isToday(day) 
                            ? 'border-[#2F5BEA]/30 bg-[#F0F4FF] shadow-sm' 
                            : 'border-[#E6E9F0] bg-white shadow-sm'
                        }`}>
                          <p className="text-[12px] font-bold text-[#14213D]">{cellData.subject}</p>
                          <p className="mt-0.5 text-[10px] font-semibold text-[#2F5BEA]">{cellData.class}</p>
                          <p className="mt-1 text-[10px] text-[#8A94A6]">{cellData.room}</p>
                        </div>
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <span className="text-[10px] font-medium text-[#E6E9F0]">—</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}

        </div>
      </div>

    </div>
  );
}