import React, { useState } from 'react'

//Css
import styles from '../styles/Server/ServerDetails.module.css'

//Icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { Col, Form, ProgressBar, Row } from 'react-bootstrap';

// line Chart
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js';
import EditModal from './Components/ListsServer/EditModal';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function ServerDetails() {
    const navigate = useNavigate()
    
    //Line Graph
    const data = {
        labels: ['1 min ago', '30 sec ago', 'Now'],
        datasets: [
          {
            label: 'CPU Usage (%)',
            data: [35, 40, 45], // Sample data
            borderColor: 'red',
            backgroundColor: 'rgba(255, 0, 0, 0.2)',
            tension: 0.4, // For smooth curve
            pointRadius: 3, // Remove data points for a cleaner look
          },
        ],
      };
    
      const options = {
        responsive: true,
        plugins: {
          legend: {
            display: true,
            labels: {
              color: '#0b0d1e80',
              font: {
                size: 12,   // Correct way to set font size
                weight: '500' // Correct way to set font weight (e.g., 'bold', '600', '700')
              }
            },
          },
        },
        scales: {
          x: {
            ticks: {
                color: '#0b0d1e80',  // Custom color for x-axis values
                font: {
                    size: 10,       // Custom font size for x-axis values
                }
            },
            grid: { color: '#E0E0E0' },
          },
          y: {
            ticks: {
                color: '#0b0d1e80',  // Custom color for x-axis values
                font: {
                    size: 10,       // Custom font size for x-axis values
                }
            },
            grid: { color: '#E0E0E0' },
            suggestedMin: 35, // Optional: Adjust based on data
            suggestedMax: 45, // Optional: Adjust based on data
          },
        },
      };

      //Edit Modal
      const [edit_modal,setEdit_modal] = useState(false)
  return (
    <>
       {/* Top Bar */}
    <div className={styles.top_bar_main_div}>
      {/* User Info */}
      <div className='d-flex gap-3 align-items-center'>
        <FaArrowLeftLong className={styles.top_bar_arrow} onClick={()=> navigate(-1)}/>

       <p className={styles.top_bar_server_name}>
       Server Name
       </p>
      </div>

      {/* Edit Action button */}
      <div className='d-flex gap-2'>
          {/* Edit */}
         <button className={styles.top_bar_edit_btn}
                 onClick={()=>setEdit_modal(true)}>
          Edit
         </button>

         {/* Dots */}
         <button className={styles.top_bar_edit_btn}>
          <HiOutlineDotsHorizontal/>
         </button>
      </div>
    </div>
    {/* End of Top Bar */}

    {/* Content */}
    <>
    <div className={styles.serv_info_main_div}>
        {/* Overview */}
        <div className={styles.serv_info_div}>
         <p className={styles.serv_info_title}>
         Server Overview
         </p>

         {/* Div1 */}
         <Row>
            <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Server Name
           </p>
           </Col>
           
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           Server-01
           </p>
           </Col>
         </Row>

         {/* Div2 */}
         <Row>
         <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           IP Address
           </p>
           </Col>
          
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           192.168.1.1
           </p>
           </Col>
         </Row>

         {/* Div2 */}
         <Row>
         <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Location
           </p>
           </Col>
            
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           Mumbai Data Center
           </p>
           </Col>
         </Row>

          {/* Div3 */}
          <Row>
          <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Status
           </p>
           </Col>
            
           <Col md={7} xs={7}>
           <Form.Select name='active' className={styles.detials_drp}>
             <option value='' disabled>Select</option>
              <option value='Active'>Active</option>
            </Form.Select>
            </Col>
         </Row>

        </div>

        {/* Specifications */}
        <div className={styles.serv_info_div}>
         <p className={styles.serv_info_title}>
         Server Specifications
         </p>

         {/* Div1 */}
         <Row>
            <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Operating System
           </p>
           </Col>
           
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           Ubuntu 22.04 LTS
           </p>
           </Col>
         </Row>

         {/* Div2 */}
         <Row>
         <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Amount
           </p>
           </Col>
          
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           45,000
           </p>
           </Col>
         </Row>

         {/* Div2 */}
         <Row>
         <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           RAM
           </p>
           </Col>
            
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           32GB DDR4
           </p>
           </Col>
         </Row>

          {/* Div3 */}
          <Row>
          <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Storage
           </p>
           </Col>
            
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           2TB SSD
           </p>
            </Col>
         </Row>

         {/* Div4 */}
         <Row>
          <Col md={5} xs={5} className='pe-0'>
           <p className={styles.server_info_name}>
           Network Speed
           </p>
           </Col>
            
           <Col md={7} xs={7}>
           <p className={styles.serv_info}>
           1Gbps
           </p>
            </Col>
         </Row>

        </div>

        <div>
        {/* Ram Usage */}
        <div className={styles.server_progress_div}>
            <div className={styles.server_circular_progress_main_div}>
                <div className='d-flex gap-2 align-items-center'>
                <div className={styles.progress_container} 
                 style={{ background: `conic-gradient(#7B849E ${90}%, #7B849E33 0%)` }}
                ></div>
                <p className={styles.server_progress_title}>
                RAM Usage
                </p>
                </div>

                <p className={styles.server_progress_val}>
                    90%
                </p>
            </div>

            {/* Progress bar */}
            <ProgressBar now={90} className={styles.server_progress_bar}/>
        </div>

        {/* Disk Usage */}
        <div className={styles.server_progress_div}>
            <div className={styles.server_circular_progress_main_div}>
                <div className='d-flex gap-2 align-items-center'>
                <div className={styles.progress_container} 
                 style={{ background: `conic-gradient(#7B849E ${90}%, #7B849E33 0%)` }}
                ></div>
                <p className={styles.server_progress_title}>
                Disk Usage
                </p>
                </div>

                <p className={styles.server_progress_val}>
                    90%
                </p>
            </div>

            {/* Progress bar */}
            <ProgressBar now={90} className={styles.server_progress_bar}/>
        </div>

        {/* CPU Usage */}
        <div className={styles.server_progress_div}>
            <div className={styles.server_circular_progress_main_div}>
                <div className='d-flex gap-2 align-items-center'>
                <div className={styles.progress_container} 
                 style={{ background: `conic-gradient(#7B849E ${90}%, #7B849E33 0%)` }}
                ></div>
                <p className={styles.server_progress_title}>
                CPU Usage
                </p>
                </div>

                <p className={styles.server_progress_val}>
                    90%
                </p>
            </div>

            {/* Progress bar */}
            <ProgressBar now={90} className={styles.server_progress_bar}/>
        </div>

        </div>
    </div>

    {/* Graph */}
    <div className={styles.serv_info_graph_main_div}>
     <p>
        CPU Usage Trend
     </p>

     <Line data={data} options={options} />
    </div>
    </>

    {/* Modal */}
    <EditModal
    show={edit_modal}
    onHide={()=>setEdit_modal(false)}
    />
    </>
  )
}

export default ServerDetails
