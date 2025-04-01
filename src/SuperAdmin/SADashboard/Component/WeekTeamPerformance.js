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
                backgroundColor: ['#2DCFF5', '#2DCFF5', '#2DCFF5', '#2DCFF5'],
                hoverBackgroundColor: ['#1888AF', '#1888AF', '#1888AF', '#1888AF'], // Dark blue on hover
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
                // external: function (context) {
                //     let tooltipEl = document.getElementById('custom-tooltip');
    
                //     // Create tooltip container if it doesn't exist
                //     if (!tooltipEl) {
                //         tooltipEl = document.createElement('div');
                //         tooltipEl.id = 'custom-tooltip';
                //         tooltipEl.style.position = 'absolute';
                //         tooltipEl.style.background = '#ffffff';
                //         tooltipEl.style.color = '#282828';
                //         tooltipEl.style.padding = '15px';
                //         tooltipEl.style.border = '2px solid #eeeeee';
                //         tooltipEl.style.borderRadius = '8px';
                //         tooltipEl.style.fontSize = '18px';
                //         tooltipEl.style.fontWeight = 'bold';
                //         tooltipEl.style.width = '200px';  // Set fixed width
                //         tooltipEl.style.textAlign = 'center';
                //         tooltipEl.style.pointerEvents = 'none';
                //         tooltipEl.style.boxShadow = '0px 4px 8px rgba(0,0,0,0.1)';
                //         tooltipEl.style.opacity = '0';
                //         tooltipEl.style.transition = 'opacity 0.2s ease-in-out';
                //         document.body.appendChild(tooltipEl);
                //     }
    
                //     const tooltipModel = context.tooltip;
                //     if (tooltipModel.opacity === 0) {
                //         tooltipEl.style.opacity = '0';
                //         return;
                //     }
    
                //     // Get the value from the tooltip
                //     if (tooltipModel.dataPoints) {
                //         let value = tooltipModel.dataPoints[0].raw;
                //         tooltipEl.innerHTML = `<span>${value}</span>`;  // Only show the number
                //     }
    
                //     // Get the chart position
                //     const chartPosition = context.chart.canvas.getBoundingClientRect();
    
                //     // Set tooltip position
                //     tooltipEl.style.opacity = '1';
                //     tooltipEl.style.left = chartPosition.left + window.pageXOffset + tooltipModel.caretX - 250 + 'px'; // Center horizontally
                //     tooltipEl.style.top = chartPosition.top + window.pageYOffset + tooltipModel.caretY + 'px';
                // }
                callbacks: {
                    label: function () {
                        return ''; // Hides the label completely
                    },
                    title: function(tooltipItems) {
                        return tooltipItems[0].raw; // Shows only the number as the title
                    }
                },
                backgroundColor: '#ffffff', // Change background color
            titleColor: '#1888AF',      // Title text color
            bodyColor: '#1888AF',       // Body text color
            borderColor: '#eeeeee',     // Border color
            borderWidth: 2,             // Border width
            cornerRadius: 8,           // Rounded corners
            displayColors: false,        // Hide color boxes in tooltip
            titleAlign: 'center', // Center the number inside the tooltip
            boxWidth: 500,  // Increase tooltip box width
            padding: 10,  // Increase padding to make tooltip wider
            caretSize: 8, // Adjust arrow size to make it more visible
            }
        },
        scales: {
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: '#000000',  // Custom color for x-axis values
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
                    color: '#000000',  // Custom color for x-axis values
                    font: {
                        size: 12,       // Custom font size for x-axis values
                    }
                }
            }
        },
        // barPercentage: 0.5,         // Reduces the bar width
        // categoryPercentage: 0.8     // Reduces the gap between bars
        barPercentage: 0.8,         // Slightly wider bars
        categoryPercentage: 0.4     // Reduces the gap between bars
    };
  
  return (
    <>
      <Bar data={team_data} options={team_options} />
    </>
  )
}

export default WeekTeamPerformance
