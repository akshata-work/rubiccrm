import { differenceInCalendarDays, parseISO } from 'date-fns';
import React from 'react'

export const GetDate7or15DaysDiff = (dateStr) => 
{
  if(dateStr)
  {
    
    const today = new Date();
    const targetDate = parseISO(dateStr); // Safely parse the "YYYY-MM-DD" string
    const daysDiff = differenceInCalendarDays(targetDate, today);

    let color = '#EDF1F5';
    if (daysDiff < 0) color = '#EDF1F5';
    else if (daysDiff <= 7) color = '#dc3545';
    else if (daysDiff <= 15) color = 'yellow';
  
    return {
      backgroundColor: color,
      color: color === '#dc3545' ? '#FFFFFF' : '#2A2A3C', // Optional: set text color based on bg
    };
  }
}

