import React, { useEffect, useRef, useState } from 'react'

//CSS
import styles from '../styles/SADashboard/SADashboard.module.css'

//Images
import growth_inc from '../../assets/growth_inc.svg'
import growth_desc from '../../assets/growth_desc.svg'

//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';

//Tabs
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

import { Col, Form, InputGroup, Row, Table } from 'react-bootstrap';
import { FaAngleDown, FaAngleLeft, FaAngleRight, FaAngleUp, FaCalendarAlt } from 'react-icons/fa';


import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import WeekTeamPerformance from './Graphs/WeekTeamPerformance';
import MonthlyPerformance from './Graphs/MonthlyPerformance';
import YearPerformance from './Graphs/YearPerformance';


//Date
import {format} from 'date-fns'
import NoDataFound from '../CommonComponent/NoDataFound';
import YearComparisonLineGraph from './Graphs/YearComparisonLineGraph';
import DoughnutGraph from './Graphs/DoughnutGraph';
import RevenueDeptVertBarGraph from './Graphs/RevenueDeptVertBarGraph';
import FunnelGraph from './Graphs/FunnelGraph';



function SADashboard() {

  //Date Range
  const [dateRange, setDateRange] = useState({ start: new Date(), end: new Date() });

  // Function to handle date selection
  const handleEvent = (event, picker) => {
    setDateRange({
      start: picker.startDate,
      end: picker.endDate
    });

    // setDateRange(
    //   `${picker.startDate.format('MM/DD/YYYY')} - ${picker.endDate.format('MM/DD/YYYY')}`
    // );
  };

// Table
const dummy_data = [
        { id: 1, client: 'Neeraj Shah', industry: 'Hotel', service: 'Social Media', mobile: '94829 29389',referred_by: 'Sachin Patil' },
        { id: 2, client: 'John Doe',  industry: 'IT', service: 'Hosting', mobile: '64829 29389',referred_by: 'Preeti Savant'  },
    ];

    const [clients_data,setClients_data] = useState([])

    useEffect(()=>{
        setClients_data(dummy_data)
    },[])
  
    //Sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (column) => {
    const sortedLeads = GetTableSortColumn(clients_data,column,sortConfig, setSortConfig)
    setClients_data(sortedLeads);
    };

    //Team Tab
    const [team_cat,setTeam_cat] = useState('week')

  //Meetings Date
  const [currentDate_meeting, setCurrentDate_meeting] = useState(new Date());
  const prevBtn_fun = () =>
  {
    const nextMonth = new Date(currentDate_meeting);
    nextMonth.setMonth(nextMonth.getMonth() - 1);
    setCurrentDate_meeting(nextMonth);
  }

  const nextBtn_fun = () =>
  {
    const nextMonth = new Date(currentDate_meeting);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    setCurrentDate_meeting(nextMonth);
  }

  //Meeting
  const meet_ref = useRef([])
  const meet_open_fun = (id) =>
  {
    meet_ref.current[id].classList.toggle(styles.meet_active)
  }
  return (
    <>
      {/* Top Bar */}
      <div className={styles.dash_top_bar_main_div}>
          <p>
          Welcome Back, Vikash Kumar
          </p>
          
          
          <DateRangePicker onApply={handleEvent} 
                           initialSettings={{ startDate: new Date(), endDate: new Date() }}>
          <div className='dash_date_range_main_div'>
           <Form.Control type="text" className='dash_date'
                          value={`${format(dateRange.start,'dd MMMM yyyy')} to ${format(dateRange.end,'dd MMMM yyyy')}`}
                         />
          <FaCalendarAlt className='dash_cal_icon'/>

      </div>
          </DateRangePicker>

      </div>
      {/* End of Top Bar */}
     
     {/* Line and Pie Graph */}
     <Row className='m-0'>
      <Col lg={5} className={styles.dash_line_graph_left_col}>
      <YearComparisonLineGraph/>
      </Col>

      <Col lg={7} className={styles.dash_top_doughnut_revenu_col}>
      <Row className='h-100'>
        <Col md={6} className={styles.dougnut_col}>
       <DoughnutGraph/>
        </Col>

        <Col md={6}>
        <div className={styles.dash_revenue_content_mian_div}>
          {/* Div 1 */}
        <div className={styles.dash_revenue_main_div}>
           <div>
            <p className={styles.dash_revenue_title}>
            Total Revenue
            </p>

            <p className={styles.dash_revenue_amt}>
            ₹34,201
            </p>
           </div>

           <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            <img src={growth_inc} alt='growth' className={styles.dash_revenue_growth_img}/> +9.33%
           </div>
        </div>
         
         {/* Div 2 */}
         <div className={styles.dash_revenue_main_div}>
           <div>
            <p className={styles.dash_revenue_title}>
            Total Sales
            </p>

            <p className={styles.dash_revenue_amt}>
            34,201
            </p>
           </div>

           <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            <img src={growth_inc} alt='growth' className={styles.dash_revenue_growth_img}/> +8.33%
           </div>
        </div>

        {/* Div 3 */}
        <div className={styles.dash_revenue_main_div}>
           <div>
            <p className={styles.dash_revenue_title}>
            On Going
            </p>

            <p className={styles.dash_revenue_amt}>
            320
            </p>
           </div>

           <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#F5E9EA',
                        color: "#9E0909"
                }}>
            <img src={growth_desc} alt='growth' className={styles.dash_revenue_growth_img}/> +8.03%
           </div>
        </div>

        {/* Div 4 */}
        <div className={styles.dash_revenue_main_div}>
           <div>
            <p className={styles.dash_revenue_title}>
            Total Leads
            </p>

            <p className={styles.dash_revenue_amt}>
            2,480
            </p>
           </div>

           <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            <img src={growth_inc} alt='growth' className={styles.dash_revenue_growth_img}/> +8.03%
           </div>
        </div>

        </div>
       
        </Col>
      </Row>
      </Col>
     </Row>

     {/* Bar Graph */}
     <RevenueDeptVertBarGraph/>
    

    {/* Table and Funnel */}
    <div className={styles.tbl_graph_main_div}>
     <Row className='m-0'>
      <Col lg={8} className={styles.dash_line_graph_left_col}>
      <div className={styles.tbl_graph_div}>
      <Tabs
      defaultActiveKey="new_clients"
      className={styles.dash_tab}
    >
      <Tab eventKey="new_clients" title="New Clients">
      {
            clients_data.length !== 0 &&
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Client <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('client')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('client')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Industry <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('industry')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('industry')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Service <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('service')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Mobile <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('mobile')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('mobile')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Referred By <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('referred_by')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('referred_by')}/>
                                </div>
                        </div>
                    </th>
                   
                </tr>
            </thead>
            <tbody>
                {clients_data.map((val,index) => (
                    <tr key={index}>
                       
                        <td>
                        {val.client !== 'undefined' && val.client !== null ? val.client : ''}
                            
                        </td>
                        <td>
                        {val.industry !== 'undefined' && val.industry !== null ? val.industry : ''}  
                        </td>
                        <td>
                          
                        {val.service !== 'undefined' && val.service !== null ? 
                        <div className={styles.dash_tbl_service_div}
                             style={{backgroundColor: '#EDF1F5'}}>
                        {val.service}
                        </div>
                        : ''}
                        
                        </td>
                        
                        <td>
                        {val.mobile !== 'undefined' && val.mobile !== null ? val.mobile : ''}
                        </td>

                        <td>
                        {val.referred_by !== 'undefined' && val.referred_by !== null ? val.referred_by : ''}
                            
                        </td>
                        
                       
                    </tr>
                ))}
            </tbody>
    </Table>
        }
      </Tab>
      <Tab eventKey="renewals" title="Renewals">
        <div className={styles.tbl_no_data_found}>
          No Data found
        </div>
        
      </Tab>
      <Tab eventKey="terminations" title="Terminations">
      <div className={styles.tbl_no_data_found}>
          No Data found
        </div>
      </Tab>
    </Tabs>
      </div>

      {/* Bar Graph */}
      <div className={`${styles.tbl_graph_div} ${styles.tbl_hori_bar_graph_div}`}>
      <div className={styles.team_graph_div}>
        <p>
        Team Performance 
        </p>

        <div className={styles.team_tab_main_div}>
          <button className={team_cat === 'week' ? `${styles.team_tab_btn} ${styles.active}` : styles.team_tab_btn}
                  onClick={()=>setTeam_cat('week')}>
            Week
          </button>

          <button className={team_cat === 'month' ? `${styles.team_tab_btn} ${styles.active}` : styles.team_tab_btn}
                  onClick={()=>setTeam_cat('month')}>
            Month
          </button>

          <button className={team_cat === 'year' ? `${styles.team_tab_btn} ${styles.active}` : styles.team_tab_btn}
                  onClick={()=>setTeam_cat('year')}>
            Year
          </button>
        </div>
      </div>

      <div className='mt-3'>
        {
          team_cat === 'week' &&
          <WeekTeamPerformance/>
        }

        {
          team_cat === 'month' &&
          <MonthlyPerformance/> 
        }

        {
          team_cat === 'year' &&
          <YearPerformance/>
        }
        
      </div>
      
      </div>
      </Col>

      <Col lg={4} className={styles.funnel_col}>
      {/* Funnel */}
      <FunnelGraph/>

      {/* Meetings */}
      <div className={styles.meeting_tab_div}>
        {/* <div className={styles.meeting_cal_main_div}>
         <button onClick={()=>prevBtn_fun()}>
          <FaAngleLeft/>
         </button>

         <p>
         {format(new Date(currentDate_meeting), 'MMMM yyyy')}
         </p>

         <button onClick={()=>nextBtn_fun()}>
          <FaAngleRight/>
         </button>
      </div> */}

      <div>
      <Tabs
      defaultActiveKey="top_10_clients"
      className={`${styles.dash_tab} ${styles.meeting_tab}`}
    >
      {/* <Tab eventKey="meetings" title="Meetings">
      
      <div className={styles.dash_meet_main_div}>
         <div className='d-flex justify-content-between align-items-center'>
           <div className={styles.dash_meetname_div} 
                style={{backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            Marketing Bussiness
           </div>

           <div className={styles.dash_meet_arrow_div}
                onClick={()=>meet_open_fun(1)}>
            <FaAngleDown/>
           </div>
         </div>

         <div className={`${styles.meet_content_div} mt-3`} 
              ref={(el)=>meet_ref.current[1] = el}>
          <p className={styles.dash_meet_title}>
          Meeting with Leslie Perez
          </p>

          <p className={styles.dash_meet_time}>
          09:00 - 09:45 AM (UTC)
          </p>
         </div>
      </div>

       
       <div className={styles.dash_meet_main_div}>
         <div className='d-flex justify-content-between align-items-center'>
           <div className={styles.dash_meetname_div} 
                style={{backgroundColor: '#9E090914',
                        color: "#9E0909"
                }}>
            Brainstorming Session
           </div>

           <div className={styles.dash_meet_arrow_div}
                  onClick={()=>meet_open_fun(2)}>
            <FaAngleDown/>
           </div>
         </div>

         <div className={`${styles.meet_content_div} mt-3`} 
              ref={(el)=>meet_ref.current[2] = el}>
          <p className={styles.dash_meet_title}>
          Meeting with Leslie Perez
          </p>

          <p className={styles.dash_meet_time}>
          09:00 - 09:45 AM (UTC)
          </p>
         </div>
      </div>
      </Tab> */}
      <Tab eventKey="top_10_clients" title="Top 10 Clients">
        <ol className={styles.dash_top_clients_ol}>
          {/* 1 */}
          <li className={styles.dash_top_clients_main_div}>
          <p className={styles.dash_top_client_name}>
           Rubiq
          </p>

          <p className={styles.dash_top_clients_info}>
           <span>₹4000</span> - <span>Digital Marketing</span>
          </p>
          </li>

          {/* 2 */}
          <li className={styles.dash_top_clients_main_div}>
          <p className={styles.dash_top_client_name}>
           Veara
          </p>

          <p className={styles.dash_top_clients_info}>
           <span>₹5000</span> - <span>SEO</span>
          </p>
          </li>

          {/* 3 */}
          <li className={styles.dash_top_clients_main_div}>
          <p className={styles.dash_top_client_name}>
           Neelams
          </p>

          <p className={styles.dash_top_clients_info}>
           <span>₹6000</span> - <span>SEO</span>
          </p>
          </li>

          {/* 4 */}
          <li className={styles.dash_top_clients_main_div}>
          <p className={styles.dash_top_client_name}>
           29Tech
          </p>

          <p className={styles.dash_top_clients_info}>
           <span>₹9000</span> - <span>Development</span>
          </p>
          </li>

           {/* 5 */}
           <li className={styles.dash_top_clients_main_div}>
          <p className={styles.dash_top_client_name}>
           Yacht Club
          </p>

          <p className={styles.dash_top_clients_info}>
           <span>₹10000</span> - <span>Hosting</span>
          </p>
          </li>

          {/* 6 */}
          <li className={styles.dash_top_clients_main_div}>
          <p className={styles.dash_top_client_name}>
           Mudra Art Academy
          </p>

          <p className={styles.dash_top_clients_info}>
           <span>₹11000</span> - <span>Digital marketing</span>
          </p>
          </li>

          {/* 7 */}
          <li className={styles.dash_top_clients_main_div}>
          <p className={styles.dash_top_client_name}>
           VVR
          </p>

          <p className={styles.dash_top_clients_info}>
           <span>₹50000</span> - <span>Development</span>
          </p>
          </li>

          {/* 8 */}
          <li className={styles.dash_top_clients_main_div}>
          <p className={styles.dash_top_client_name}>
          Vibrant Villa
          </p>

          <p className={styles.dash_top_clients_info}>
           <span>₹30000</span> - <span>Digital marketing</span>
          </p>
          </li>

          {/* 9 */}
          <li className={styles.dash_top_clients_main_div}>
          <p className={styles.dash_top_client_name}>
          HomeGuru
          </p>

          <p className={styles.dash_top_clients_info}>
           <span>₹90000</span> - <span>SEO</span>
          </p>
          </li>

          {/* 10 */}
          <li className={styles.dash_top_clients_main_div}>
          <p className={styles.dash_top_client_name}>
          IndoThai
          </p>

          <p className={styles.dash_top_clients_info}>
           <span>₹80000</span> - <span>Digital marketing</span>
          </p>

          </li>
        </ol>
      </Tab>
    </Tabs>
      </div>
        
        </div>


      </Col>
     </Row>
    </div>
        {/* {console.log('currentDate_meeting:',currentDate_meeting)} */}
    </>
  )
}

export default SADashboard
