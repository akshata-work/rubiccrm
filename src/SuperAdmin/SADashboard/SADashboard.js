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
import { FaCalendarAlt } from 'react-icons/fa';


import WeekTeamPerformance from './Graphs/WeekTeamPerformance';
import MonthlyPerformance from './Graphs/MonthlyPerformance';
import YearPerformance from './Graphs/YearPerformance';


//Date
import {endOfMonth, format, startOfMonth} from 'date-fns'
import NoDataFound from '../CommonComponent/NoDataFound';
import YearComparisonLineGraph from './Graphs/YearComparisonLineGraph';
import DoughnutGraph from './Graphs/DoughnutGraph';
import RevenueDeptVertBarGraph from './Graphs/RevenueDeptVertBarGraph';
import FunnelGraph from './Graphs/FunnelGraph';
import Client from './ClientRenewalTerminationTab/Client';
import ServerRenewal from './ClientRenewalTerminationTab/ServerRenewal';
import UpcomingTerminated from './ClientRenewalTerminationTab/UpcomingTerminated';
import TerminatedServices from './ClientRenewalTerminationTab/TerminatedServices';
import Renewal from './ClientRenewalTerminationTab/Renewal';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';



function SADashboard() {

  //Date Range
  // const [dateRange, setDateRange] = useState({ start: new Date(), end: new Date() });
 // const [dateRange, setDateRange] = useState({ start: '', end: '' });
 const [dateRange, setDateRange] = useState({ 
   start: startOfMonth(new Date()),
  end: endOfMonth(new Date()),
});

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

  //First Name,Last Name
  const fname = useSelector((state)=>state.crm_authData.fname)
  const lname = useSelector((state)=>state.crm_authData.lname)

  //Revenue card
  const [card_data,setCard_data] = useState({})

  useEffect(()=>{
    getCardData()
  },[dateRange.start,dateRange.end])

  const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const getCardData = async() =>
  {
    try
    {
       let apiUrl = `${process.env.REACT_APP_BASE_URL}dashboard/stats/${reg_id}`;

      if (dateRange.start && dateRange.end) //This handles empty,undefined aand null
      {
        apiUrl += `?from_date=${format(new Date(dateRange.start),'yyyy-MM-dd')}&to_date=${format(new Date(dateRange.end),'yyyy-MM-dd')}`;
      }
      //console.log('stats_apiUrl:',apiUrl)
      const response = await fetch(apiUrl,{
        method: 'GET',
        headers: {
            'x-auth-token' : auth_token
        }
    })

    const res_data = await response.json()
    //console.log('res_data_card:',res_data)
    if(res_data.status === '1')
      {
        setCard_data(res_data.data)
      }
      else
      {
        setCard_data({})
      }
    }
    catch(error)
    {
      console.error('API error:',error)
    }
  }

  //Top 10clients
  const [top_10,setTop_10] = useState([])
  useEffect(()=>{
    getTop10Clients()
  },[])

  const getTop10Clients = async() =>
  {
    try
    {
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}dashboard/top-clients/${reg_id}`,{
        method: 'GET',
        headers: {
            'x-auth-token' : auth_token
        }
    })

    const res_data = await response.json()
    //console.log('res_data_10:',res_data)
    if(res_data.status === '1')
      {
        setTop_10(res_data.data)
      }
      else
      {
        setTop_10({})
      }
    }
    catch(error)
    {
      console.error('API error:',error)
    }
  }

  //Detail Page
          const navigate = useNavigate()
          const detail_fun = (id) =>
          {
              navigate('/cilent-details',{
                  state:{
                      client_id: id
                  }
               })
          }
  return (
    <>
      {/* Top Bar */}
      <div className={styles.dash_top_bar_main_div}>
          <p>
          Welcome Back, {fname} {lname}
          </p>
          
          
          <DateRangePicker onApply={handleEvent} 
                           //initialSettings={{ startDate: new Date(), endDate: new Date() }}
                           >
          <div className='dash_date_range_main_div'>
           <Form.Control type="text" 
                        className='dash_date'
                        placeholder='Select the Date Range'
                          // value={
                          //   (dateRange.start !== '' && dateRange.end !== '') ?
                          //   `${format(dateRange.start,'dd MMMM yyyy')} to ${format(dateRange.end,'dd MMMM yyyy')}`
                          //   : ''
                          // }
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
          {
            Object.keys(card_data || {}).length > 0 ?
            <>
          {/* Div 1 */}
        <div className={styles.dash_revenue_main_div}>
           <div>
            <p className={styles.dash_revenue_title}>
            Total Revenue
            </p>

            <p className={styles.dash_revenue_amt}>
            {card_data.service_revenue !== 'undefined' &&
             card_data.service_revenue !== null ? 
             `₹${card_data.service_revenue}` : '-'}
            </p>
           </div>

           {/* <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            <img src={growth_inc} alt='growth' className={styles.dash_revenue_growth_img}/> +9.33%
           </div> */}
        </div>
         
         {/* Div 2 */}
         <div className={styles.dash_revenue_main_div}
              style={{cursor: 'pointer'}}
              onClick={()=>navigate('/view-clients')}>
           <div>
            <p className={styles.dash_revenue_title}>
            Total Sales
            </p>

            <p className={styles.dash_revenue_amt}>
            {card_data.total_sales !== 'undefined' &&
             card_data.total_sales !== null ? 
             card_data.total_sales : '-'}
            </p>
           </div>

           {/* <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            <img src={growth_inc} alt='growth' className={styles.dash_revenue_growth_img}/> +8.33%
           </div> */}
        </div>

        {/* Div 3 */}
        <div className={styles.dash_revenue_main_div}
             style={{cursor: 'pointer'}}
              onClick={()=>navigate('/pms')}>
           <div>
            <p className={styles.dash_revenue_title}>
            On Going
            </p>

            <p className={styles.dash_revenue_amt}>
            {card_data.ongoing_clients !== 'undefined' &&
             card_data.ongoing_clients !== null ? 
             card_data.ongoing_clients : '-'}
            </p>
           </div>

           {/* <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#F5E9EA',
                        color: "#9E0909"
                }}>
            <img src={growth_desc} alt='growth' className={styles.dash_revenue_growth_img}/> +8.03%
           </div> */}
        </div>

        {/* Div 4 */}
        <div className={styles.dash_revenue_main_div}
              style={{cursor: 'pointer'}}
              onClick={()=>navigate('/view-leads')}>
           <div>
            <p className={styles.dash_revenue_title}>
            Total Leads
            </p>

            <p className={styles.dash_revenue_amt}>
            {card_data.total_leads !== 'undefined' &&
             card_data.total_leads !== null ? 
             card_data.total_leads : '-'}
            </p>
           </div>

           {/* <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            <img src={growth_inc} alt='growth' className={styles.dash_revenue_growth_img}/> +8.03%
           </div> */}
        </div>
            </>
            :
            <NoDataFound/>
          }

        </div>
       
        </Col>
      </Row>
      </Col>
     </Row>

     {/* Bar Graph */}
     <RevenueDeptVertBarGraph/>
    

    {/* Table, Top 10 Clients and Funnel */}
    <div className={styles.tbl_graph_main_div}>
     <Row className='m-0'>
      <Col lg={8} className={styles.dash_line_graph_left_col}>
      <div className={styles.tbl_graph_div}>
      <Tabs
      defaultActiveKey="new_clients"
      className={styles.dash_tab}
    >
      <Tab eventKey="new_clients" title="New Clients">
      <Client/>
      </Tab>
      <Tab eventKey="server_renewals" title="Server Renewals">
       <ServerRenewal/>
        
      </Tab>
      <Tab eventKey="renewals" title="Renewals">
      <Renewal 
              //from_date={dateRange.start !== '' ? format(new Date(dateRange.start), 'yyyy-MM-dd') : ''} 
              //to_date={dateRange.end !== '' ? format(new Date(dateRange.end), 'yyyy-MM-dd') : ''}
              from_date={format(new Date(dateRange.start), 'yyyy-MM-dd')} 
              to_date={format(new Date(dateRange.end), 'yyyy-MM-dd')}
                          />
        
      </Tab>
      <Tab eventKey="upcoming_terminations" title="Upcoming Terminations">
      <UpcomingTerminated 
                          //from_date={dateRange.start !== '' ? format(new Date(dateRange.start), 'yyyy-MM-dd') : ''} 
                          //to_date={dateRange.end !== '' ? format(new Date(dateRange.end), 'yyyy-MM-dd') : ''}
                          from_date={format(new Date(dateRange.start), 'yyyy-MM-dd')} 
                          to_date={format(new Date(dateRange.end), 'yyyy-MM-dd')}
                          />
      </Tab>
      <Tab eventKey="terminated_services" title="Terminated Services">
      <TerminatedServices 
                          //from_date={dateRange.start !== '' ? format(new Date(dateRange.start), 'yyyy-MM-dd') : ''} 
                          //to_date={dateRange.end !== '' ? format(new Date(dateRange.end), 'yyyy-MM-dd') : ''}
                          from_date={format(new Date(dateRange.start), 'yyyy-MM-dd')} 
                          to_date={format(new Date(dateRange.end), 'yyyy-MM-dd')}
                          />
      </Tab>
    </Tabs>
      </div>

      {/* Bar Graph */}
      {/* <div className={`${styles.tbl_graph_div} ${styles.tbl_hori_bar_graph_div}`}>
      <div className={styles.team_graph_div}>
        <p>
        Team Performance 
        </p>

      </div>

      <div className='mt-3'>
        {
          team_cat === 'week' &&
          <WeekTeamPerformance/>
        }

        
      </div>
      
      </div> */}

       {/* Top 10 */}
      <div className={styles.meeting_tab_div}>

<div>
<Tabs
defaultActiveKey="top_10_clients"
className={`${styles.dash_tab} ${styles.meeting_tab}`}
>
<Tab eventKey="top_10_clients" title="Top 10 Clients">
  {
    top_10.length !== 0 ?
    <>
     <ol className={styles.dash_top_clients_ol}>
    {
      top_10.map((val,index)=>{
        return <li className={styles.dash_top_clients_main_div} key={index}>
        <p className={styles.dash_top_client_name}
        onClick={() => detail_fun(val.client_id)}>
         {val.client_name ? val.client_name : ''}
        </p>

        <p className={styles.dash_top_clients_info}>
         <span>{val.one_time_revenue ? `₹${val.one_time_revenue} - ` : 
               val.monthly_revenue ? `₹${val.monthly_revenue} - ` : ''}
          {val.service_codes ? val.service_codes : ''}</span>
        </p>
        </li>
      })
    }
    

  </ol>
    </>
    :
    <NoDataFound/>
  }
 
</Tab>
</Tabs>
</div>
  
  </div>


      </Col>

      <Col lg={4} className={styles.funnel_col}>
      {/* Funnel */}
      <FunnelGraph 
                    //from_date={dateRange.start !== '' ? format(new Date(dateRange.start), 'yyyy-MM-dd') : ''} 
                    //to_date={dateRange.end !== '' ? format(new Date(dateRange.end), 'yyyy-MM-dd') : ''}
                    from_date={format(new Date(dateRange.start), 'yyyy-MM-dd')} 
                    to_date={format(new Date(dateRange.end), 'yyyy-MM-dd')}
                    />

     


      </Col>
     </Row>
    </div>
        {/* {console.log('dateRange:',dateRange)} */}
    </>
  )
}

export default SADashboard
