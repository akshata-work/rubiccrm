import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';

//Css
import styles from "../../../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { Col, ProgressBar, Row, } from 'react-bootstrap';
import { FaCalendarAlt } from "react-icons/fa";


//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';


//Chart
import { Chart as ChartJS, ArcElement, Tooltip, Legend, plugins } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
ChartJS.register(ArcElement, Tooltip, Legend);

function Section1() {
    // Doughnut Chart
    
    const baseDataConfig = {
        labels: ['AWS', 'Godaddy', 'Indialinks', 'Hostinger', 'Other'],
        datasets: [
            {
                backgroundColor: ['#BEA8FF', '#FF9D2B', '#E3E72D', '#31CBED', '#21D373'],
                hoverBackgroundColor: ['#BEA8FF', '#FF9D2B', '#E3E72D', '#31CBED', '#21D373']
            }
        ]
    };

   
    const options = {
        plugins: {
            legend: {
                display: false, // Hides the legend (removes labels)
              },
            tooltip: {
                callbacks: {
                    title: function (tooltipItems) {
                        const dataIndex = tooltipItems[0].dataIndex;
                        const label = baseDataConfig.labels[dataIndex]; // Fetch label directly from the labels array
                        const dataset = tooltipItems[0].dataset;
                        const percentage = ((dataset.data[dataIndex] / dataset.data.reduce((a, b) => a + b)) * 100).toFixed(0);
                        return `${label} (${percentage}%)`; // Example: AWS (45%)
                    },
                    label: function (tooltipItem) {
                        const value = tooltipItem.raw.toLocaleString();
                        return `₹ ${value}`; // Currency format
                    }
                },
                labelColor: function (tooltipItem) {
                    const dataIndex = tooltipItem.dataIndex;
                    const color = baseDataConfig.datasets[0].backgroundColor[dataIndex];
                    return {
                        borderColor: color,
                        backgroundColor: color
                    };
                },
                backgroundColor: '#ffffff', // White background for better contrast
                titleColor: '#282828',      // Title text color
                bodyColor: '#282828',       // Body text color
                borderColor: '#ffffff',     // Border color
                borderWidth: 2,             // Border width
                cornerRadius: 8,            // Rounded corners
                displayColors: true,          // Enables color boxes in tooltip
                titleFont: { weight: '600', size: 10 },
                bodyFont: { weight: '700', size: 12 }, 
                padding: 10,                // Padding for better spacing
            }
        },
    };
    
    const doughnutLabel = {
        id: 'doughnutLabel',
        afterDatasetsDraw(chart, args, plugins) {
            const { ctx } = chart;
            const centerX = chart.getDatasetMeta(0).data[0].x;
            const centerY = chart.getDatasetMeta(0).data[0].y;
            
           // Correct way to access custom text
        const mainText = chart.config.options.customText?.main || 'Default Main';
        const subText = chart.config.options.customText?.sub || 'Default Sub';

            ctx.save();

            //Main Text
            ctx.font = '500 10px "Work Sans", sans-serif';
            ctx.fillStyle = '#A9A9A9';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            // Display "2,300" and "Industry" on two separate lines
            ctx.fillText(mainText, centerX, centerY - 8); // Reduced vertical gap

            // Subtext styling
            ctx.font = '500 14px "Work Sans", sans-serif';
            ctx.fillStyle = '#656565';
            ctx.fillText(`₹${subText}`, centerX, centerY + 8);  // Reduced vertical gap
        }
    };
    
    //The different Data for all the three doughnut
    const chart1Data = { ...baseDataConfig, 
                         datasets: [{ ...baseDataConfig.datasets[0], data: [1500, 1000, 500, 600,300] }],
                        };

    const options1 = {
              ...options,
           customText: { main: 'Total', sub: '1,93,491' }
   };

//Date Range
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  // Function to handle date selection
  const handleEvent = (event, picker) => {
    // setDateRange({
    //   start: picker.startDate.format('MM/DD/YYYY'),
    //   end: picker.endDate.format('MM/DD/YYYY')
    // });

    setDateRange(
      `${picker.startDate.format('MM/DD/YYYY')} - ${picker.endDate.format('MM/DD/YYYY')}`
    );
  };


  return (
    <>
      {/* Donghnut Chart & Progress Bar */}
    <div className={styles.server_chart_main_div}>
        {/* Lead Industry */}
        <Row className='m-0'>
        <Col md={4} className='p-0'>
        <p className={styles.sever_chart_prog_title}>
        Server Information
        </p>
        <Doughnut data={chart1Data} options={options1} plugins={[
                    doughnutLabel
                   ]}
                    className={styles.server_chart} />
        </Col>

        <Col md={8}  className={styles.progress_server_col}>
        <div className={styles.server_progress_main_div}>
        <p className={`${styles.sever_chart_prog_title} mb-0`}>
        Utilisation
        </p>

        <div className={styles.server_date_range_main_div}>
          <DateRangePicker onApply={handleEvent} 
                           initialSettings={{ startDate: new Date(), endDate: new Date() }}>
           <Form.Control type="text" className={styles.server_date} 
                         //value={dateRange}
                         />
          </DateRangePicker>
          <FaCalendarAlt className={styles.server_cal_icon}/>

      </div>
        </div>
         
         {/* Progress bar */}
        
         <Row>
             {/* Row 1 */}
            <Col md={6} className={`${styles.server_utilisation_col_left} ${styles.server_utilisation_col}`}>
            <div className={styles.server_progress_div}>
            <div className={styles.server_circular_progress_main_div}>
                <div className='d-flex gap-2 align-items-center'>
                <div className={styles.progress_container} 
                 style={{ background: `conic-gradient(#7B849E ${90}%, #7B849E33 0%)` }}
                ></div>
                <p className={styles.server_progress_title}>
                AWS
                </p>
                </div>

                <p className={styles.server_progress_val}>
                    90%
                </p>
            </div>

            {/* Progress bar */}
            <ProgressBar now={90} className={styles.server_progress_bar}/>
            </div>
            </Col>

            <Col md={6} className={`${styles.server_utilisation_col_right} ${styles.server_utilisation_col}`}>
            <div className={styles.server_progress_div}>
            <div className={styles.server_circular_progress_main_div}>
                <div className='d-flex gap-2 align-items-center'>
                <div className={styles.progress_container} 
                 style={{ background: `conic-gradient(#7B849E ${60}%, #7B849E33 0%)` }}
                ></div>
                <p className={styles.server_progress_title}>
                Godaddy
                </p>
                </div>

                <p className={styles.server_progress_val}>
                    60%
                </p>
            </div>

            {/* Progress bar */}
            <ProgressBar now={60} className={styles.server_progress_bar}/>
            </div>
            </Col>

         {/* Row 2 */}
            <Col md={6} className={`${styles.server_utilisation_col_left} ${styles.server_utilisation_col}`}>
            <div className={styles.server_progress_div}>
            <div className={styles.server_circular_progress_main_div}>
                <div className='d-flex gap-2 align-items-center'>
                <div className={styles.progress_container} 
                 style={{ background: `conic-gradient(#7B849E ${70}%, #7B849E33 0%)` }}
                ></div>
                <p className={styles.server_progress_title}>
                Indialinks
                </p>
                </div>

                <p className={styles.server_progress_val}>
                    70%
                </p>
            </div>

            {/* Progress bar */}
            <ProgressBar now={70} className={styles.server_progress_bar}/>
            </div>
            </Col>

            <Col md={6} className={`${styles.server_utilisation_col_right} ${styles.server_utilisation_col}`}>
            <div className={styles.server_progress_div}>
            <div className={styles.server_circular_progress_main_div}>
                <div className='d-flex gap-2 align-items-center'>
                <div className={styles.progress_container} 
                 style={{ background: `conic-gradient(#7B849E ${60}%, #7B849E33 0%)` }}
                ></div>
                <p className={styles.server_progress_title}>
                Hostinger
                </p>
                </div>

                <p className={styles.server_progress_val}>
                    60%
                </p>
            </div>

            {/* Progress bar */}
            <ProgressBar now={60} className={styles.server_progress_bar}/>
            </div>
            </Col>

            <Col md={6} className={`${styles.server_utilisation_col_left} ${styles.server_utilisation_col}`}>
            <div className={styles.server_progress_div}>
            <div className={styles.server_circular_progress_main_div}>
                <div className='d-flex gap-2 align-items-center'>
                <div className={styles.progress_container} 
                 style={{ background: `conic-gradient(#7B849E ${20}%, #7B849E33 0%)` }}
                ></div>
                <p className={styles.server_progress_title}>
                Other
                </p>
                </div>

                <p className={styles.server_progress_val}>
                    20%
                </p>
            </div>

            {/* Progress bar */}
            <ProgressBar now={20} className={styles.server_progress_bar}/>
            </div>
            </Col>
         </Row>
        </Col>
    
    
    </Row>

    </div>
    {/* End of Donghnut & Progress Bar */}
    </>
  )
}

export default Section1
