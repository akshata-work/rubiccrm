import React, { useEffect, useRef, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/Leads/OverView.module.css'
import Form from 'react-bootstrap/Form';
import { PiSlidersHorizontal } from "react-icons/pi";

import { endOfMonth, format, startOfMonth } from 'date-fns';

//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';

//Icons
import { FaCalendarAlt } from 'react-icons/fa';
import Section1 from './OverViewComponent/Section1';
import Section2 from './OverViewComponent/Section2';
import { useSelector } from 'react-redux';
import Loader from '../../CommonComponents/Loader';

function OverView() {

   

   //Filter Option
   const filter_option_ref = useRef(null)
   const filter_btn_div_ref = useRef(null)
   const [filter_drp,setFilter_drp] = useState(false);

   const show_filter_option = () =>
   { 
    filter_option_ref.current.classList.toggle(styles.tbl_filter_content_display)
    setFilter_drp(!filter_drp)

    filter_btn_div_ref.current.classList.toggle('btn-active'); // bg on cick
   }
   
   //Closing the filter drp when clicked outside the div
   const handleClickOutside = (event) => 
    {
        if(filter_option_ref.current && !filter_option_ref.current.contains(event.target) &&
        filter_btn_div_ref.current && !filter_btn_div_ref.current.contains(event.target))
           {
            filter_option_ref.current.classList.remove(styles.tbl_filter_content_display)
            filter_btn_div_ref.current.classList.remove('btn-active'); // bg on cick
           }
    }
  
    useEffect(()=>{
      if(filter_drp)
      {
        document.addEventListener('mousedown',handleClickOutside)
      }
      else
      {
        document.removeEventListener('mousedown',handleClickOutside)
      }
    },[filter_drp])
   //End of Closing the filter drp when clicked outside the div
  
   //Onchange filter check box
   const [arr,setArr] = useState([])
   const handle_change = (e) =>
   {
    const {value,checked} = e.target
   
    setArr((prevValues) =>
        checked
          ? [...prevValues, value] // Add value if checked
          : prevValues.filter((item) => item !== value) // Remove value if unchecked
      );

   }
  //  End of Filter


    //Date Range
       //const [dateRange, setDateRange] = useState({ start: '', end: '' });
      //  const [dateRange, setDateRange] = useState({ 
      //    start: new Date(new Date().setMonth(new Date().getMonth() - 1)),
      //   end: new Date(),
      //  });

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
  
  //Section1 api data
    //API
    useEffect(()=>{
      getStats_fun()
  },[dateRange.start,dateRange.end])
 
  //Reg id
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const auth_token = useSelector((state)=> state.crm_authData.token)
  const [card_data,setCard_data] = useState({})
  const [loading,setLoading] = useState({stats: false,overviewData: false})

  const getStats_fun = async() =>
  {
  //  const from_date = dateRange.start !== '' ? format(new Date(dateRange.start), 'yyyy-MM-dd') : '' 
  //   const to_date = dateRange.end !== '' ? format(new Date(dateRange.end), 'yyyy-MM-dd') : ''
  const from_date = format(new Date(dateRange.start), 'yyyy-MM-dd') 
    const to_date = format(new Date(dateRange.end), 'yyyy-MM-dd')
    let apiUrl = `${process.env.REACT_APP_BASE_URL}leads/dashboard/summary/${reg_id}`;

    if (from_date && to_date) //This handles empty,undefined aand null
    {
      apiUrl += `?from_date=${from_date}&to_date=${to_date}`;
    }


    try
    {
      const response = await fetch(apiUrl,{
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
              'x-auth-token' : auth_token
          }
      })

      const res_data = await response.json()
      console.log('apiUrl_Stats:',apiUrl)
      console.log('res_data_stats:',res_data)
      if(res_data.status === '1')
      {
          setCard_data(res_data.data)
          setLoading({
            ...loading,
            stats: true
          })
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

  //Section 2
  const [sec2_data,setSec2_data] = useState([])
  useEffect(()=>{
    getOverviewData()
  },[dateRange.start,dateRange.end])

  const getOverviewData = async () =>
  {
    // const from_date = dateRange.start !== '' ? format(new Date(dateRange.start), 'yyyy-MM-dd') : '' 
    // const to_date = dateRange.end !== '' ? format(new Date(dateRange.end), 'yyyy-MM-dd') : ''
    const from_date = format(new Date(dateRange.start), 'yyyy-MM-dd') 
    const to_date = format(new Date(dateRange.end), 'yyyy-MM-dd')
    let apiUrl = `${process.env.REACT_APP_BASE_URL}leads/dashboard/table/${reg_id}`;

    if (from_date && to_date) //This handles empty,undefined aand null
    {
      apiUrl += `?from_date=${from_date}&to_date=${to_date}`;
    }
    try
    {
    const response = await fetch(apiUrl,{
      method: 'GET',
      headers: {
          'Content-Type': 'application/json',
          'x-auth-token' : auth_token
      }
  })
  const res_data = await response.json()
 // console.log('url_overview:',apiUrl)
       //console.log('res_data_overview:',res_data)
      if(res_data.status === '1')
      {
        setSec2_data(res_data.data)
        setLoading({
          ...loading,
          overviewData: true
        })
      }
      else
      {
        setSec2_data([])
      }
    }
    catch(error)
                {
                  console.error('API error:',error)
                }
  }
  return (
    <div className={styles.overview_content_main_div}>
      {/* Top bar */}
      <div className={styles.over_view_top_bar_main_div}>
        {/* Date Filter */}
        <div className={`${styles.over_filter_date_main_div} d-flex gap-3 align-items-center`}>
        <p className={styles.overview_filter_by_name}>
        Filter By :
        </p>

        {/* <Form.Control
          type='date'
          name='date'
          className={styles.overview_search_date}/> */}


      <DateRangePicker onApply={handleEvent} 
                           initialSettings={{ startDate: new Date(), endDate: new Date() }}>
          <div className='dash_date_range_main_div'>
           <Form.Control type="text" className='dash_date'
                         placeholder='Selecct Date Range'
                          // value={(dateRange.start !== '' && dateRange.end !== '') ?
                          //   `${format(dateRange.start,'MM/dd/yyyy')} - ${format(dateRange.end,'MM/dd/yyyy')}`
                          //   : ''
                          // }
                          value={`${format(dateRange.start,'dd MMMM yyyy')} to ${format(dateRange.end,'dd MMMM yyyy')}`}
                         />
          <FaCalendarAlt className='dash_cal_icon'/>

      </div>
          </DateRangePicker>
        </div>
        {/* End of Date Filter */}

        {/* Filter */}
        <div className='tbl_filter_btn_main_div'>
        <button className='tbl_filter_btn'
                onClick={()=> show_filter_option()}
                ref={filter_btn_div_ref}>
         <PiSlidersHorizontal/> Filter
        </button>

        {/* Filter_drp_content */}
        <div className={styles.tbl_filter_content} ref={filter_option_ref}>
          {/* Pitched */}
          <Form.Check 
            type='checkbox'
            label='Pitched'
            className={styles.tbl_filter_check}
            value='Pitched'
            onChange={(e)=>handle_change(e)}/>

          {/* Expected */}
          <Form.Check 
            type='checkbox'
            label='Expected'
            className={styles.tbl_filter_check}
            value='Expected'
            onChange={(e)=>handle_change(e)}/>

           {/* Closed */}
           <Form.Check 
            type='checkbox'
            label='Closed'
            className={styles.tbl_filter_check}
            value='Closed'
            onChange={(e)=>handle_change(e)}/>
        </div>
        </div>
        {/* End of Filter */}
      </div>
     {
      (loading.stats ||
      loading.overviewData) ?
      <>
     {/* Card */}
     <Section1 card_data={card_data}/>

      {/* Information */}
      <Section2 arr={arr} 
                sec2_data={sec2_data}/>
      {/* End of Information */}
      </>
      :
      <Loader/>
     }

      {/* {console.log('dateRange:',dateRange)} */}
    </div>
  )
}

export default OverView
