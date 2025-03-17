import React from 'react'

//Bar Graph
import { Bar} from 'react-chartjs-2';
import { BarElement,Chart as ChartJS,
    LineElement,
    PointElement,
    LinearScale,
    Title,
    Tooltip,
    Legend,
    CategoryScale } from 'chart.js';

ChartJS.register(
    LineElement,
    PointElement,
    LinearScale,
    Title,
    Tooltip,
    Legend,
    CategoryScale,
     Tooltip, Legend,
    BarElement,
);

function WeekTeamPerformance() {

    //Team Performance Bar Graph
    const team_data = {
        labels: ['Vikram', 'Rahul', 'Rohit', 'Sachin'],
        datasets: [
            {
                label: 'Performance',
                data: [60, 70, 50, 120],
                backgroundColor: ['#2DCFF5', '#2DCFF5', '#2DCFF5', '#1888AF'],
                borderRadius: 20,
                //barThickness: 20,
            }
        ]
    };
    
    const team_options = {
        indexAxis: 'y',
        plugins: {
          legend: {
            display: false, // Hides the legend (removes labels)
          },
            tooltip: {
                enabled: true,
                callbacks: {
                    label: function (tooltipItem) {
                        return `${tooltipItem.raw}`;
                    }
                },
                backgroundColor: '#ffffff', // Change background color
            titleColor: '#282828',      // Title text color
            bodyColor: '#282828',       // Body text color
            borderColor: '#eeeeee',     // Border color
            borderWidth: 2,             // Border width
            cornerRadius: 8,           // Rounded corners
            }
        },
        scales: {
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: '#808080B0',  // Custom color for x-axis values
                    font: {
                        size: 12,       // Custom font size for x-axis values
                    }
                }
            },
            y: {
                grid: {
                    display: false
                },
                ticks: {
                    color: '#808080B0',  // Custom color for x-axis values
                    font: {
                        size: 12,       // Custom font size for x-axis values
                    }
                }
            }
        },
        barPercentage: 0.5,         // Reduces the bar width
        categoryPercentage: 0.8     // Reduces the gap between bars
    };
  
  return (
    <>
      <Bar data={team_data} options={team_options} />
    </>
  )
}

export default WeekTeamPerformance
