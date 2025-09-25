import React, { useEffect, useState } from 'react'

//Css
import styles from '../../styles/Reports/SearchForm.module.css'
import { Col, Form, Row } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import useGetServices from '../../../CustomHooks/useGetServices'
import Select from 'react-select';

//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';
import { format } from 'date-fns'
import { FaCalendarAlt } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import useGetClients from '../../../CustomHooks/useGetClients'
import useGetIndustries from '../../../CustomHooks/useGetIndustries'

import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';

function ActiveClienteleSearchForm() {
    const [errors,setErrors] = useState({
    client: '',
    industry: '',
    revenue_range: '',
    service: '',
    date_range: ''
 })

 //API
   const reg_id = useSelector((state)=>state.crm_authData.reg_id)
 

 //On Submit
 const auth_token = useSelector((state)=>state.crm_authData.token)
const navigate = useNavigate()
const [clients,setClients] = useState([])
 const handleSubmit = async (e) =>
 {
    e.preventDefault()
    const formerrors = validate()
    if(Object.keys(formerrors).length > 0)
    {
     setErrors(formerrors)
    }
    else
    {
    
      try
      {
        
     console.log('user:',clientSelectDrp)
     console.log('dept:',indusSelectDrp)
     console.log('service:',servSelectDrp)
     console.log('dateRangeStart:',format(dateRange.start,'dd MMMM yyyy'))
     console.log('dateRangeEnd:',format(dateRange.end,'dd MMMM yyyy'))
     console.log('range:',range)

    //Clear Data
    // setClientSelectDrp([])
    // setIndusSelectDrp([])
    // setServSelectDrp([])
    // setDateRange({start: '',end: ''})
    // setRange([0,0])
     
     setClients([]) //chage on api
     navigate('/active-clientele-report-result')
    }
    catch(error)
    {
      console.error('API error:',error)
    }
     

    }
 }

 //Validate
 const validate = () =>
 {

     const newErrors = {}
    
     if(clientSelectDrp.length === 0) {newErrors.client = 'Please select clients'}

     if(indusSelectDrp.length === 0) {newErrors.industry = 'Please select industries'}

     if(servSelectDrp.length === 0) {newErrors.service = 'Please select services'}

     if(dateRange.start === '' && dateRange.end === '') {newErrors.date_range = 'Please select date range'}

     if(range[0] === 0 && range[1] === 0) {newErrors.revenue_range = 'Please select revenue_range'}

     return newErrors

 }
 
 //Client
 const client_arr_val = useGetClients()

 //Service
 const servcie_arr_val = useGetServices()

 //Department
 const indus_arr_val = useGetIndustries()


 //List of users
              
              useEffect(()=>{
                getClient()
                getIndustry()
                getService()
              },[client_arr_val,indus_arr_val,servcie_arr_val])
          
              const [client_arr,setClient_arr] = useState([])
              const [clientSelectDrp,setClientSelectDrp] = useState([])
              const getClient = async() =>
              {
                   if(client_arr_val.length !== 0)
    {
       const data = client_arr_val.map((val)=>({
                                        value: val.id,
                                        label: val.company_name
                                      }))
        setClient_arr(data)
    }
    else
    {
        setClient_arr([])
    }
              }

 //Department
 const [indus_arr,setIndus_arr] = useState([])
  const [indusSelectDrp,setIndusSelectDrp] = useState([])
  const getIndustry = () =>
  {
    if(indus_arr_val.length !== 0)
    {
       const data = indus_arr_val.filter((val)=>val.status ? val.status !== 0 : val).map((val)=>({
                                        value: val.id,
                                        label: val.industry_name
                                      }))
        setIndus_arr(data)
    }
    else
    {
        setIndus_arr([])
    }
  }

  //Service
 const [serv_arr,setServ_arr] = useState([])
  const [servSelectDrp,setServSelectDrp] = useState([])
  const getService = () =>
  {
    if(servcie_arr_val.length !== 0)
    {
       const data = servcie_arr_val.filter((val)=>val.status !== 0).map((val)=>({
                                        value: val.id,
                                        label: val.service_name
                                      }))
        setServ_arr(data)
    }
    else
    {
        setServ_arr([])
    }
  }

  //Date Range
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  // Function to handle date selection
  const handleEvent = (event, picker) => {
    setDateRange({
      start: picker.startDate,
      end: picker.endDate
    });

    setErrors({
        ...errors,
        date_range: ''
      })

  };

  //Handle Change
  const handleChangeClient = (clientSelectDrp) =>
  {
    setClientSelectDrp(clientSelectDrp)
    setErrors({
        ...errors,
        client: ''
      })
  }

   const handleChangeIndustry = (indusSelectDrp) =>
  {
    setIndusSelectDrp(indusSelectDrp)
    setErrors({
        ...errors,
        industry: ''
      })
  }

  const handleChangeServ = (servSelectDrp) =>
  {
    setServSelectDrp(servSelectDrp)
    setErrors({
        ...errors,
        service: ''
      })
  }

  // Range picker
  const [range, setRange] = useState([0,0]);
  //const [showRange, setShowRange] = useState(false);

  const handleInput = (value) => {
    setRange(value);
   // setShowRange(true);

   setErrors({
    ...errors,
    revenue_range: ''
   })
  };

  // const handleDragEnd = () => {
  //   setShowRange(false); // Hide popup when sliding ends
  // };

  return (
   <>
    
     <div className={`${styles.form_table_main_div} mb-4`}>

       {/* Client,Industry */}
    <Row>
        <Col md={6}>
         <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                   By Client Name <span>*</span>
                    </Form.Label>
                    <Select
                        isMulti
                        options={client_arr}
                        value={clientSelectDrp}
                        onChange={handleChangeClient}
                        placeholder="Select"
                        className={errors.client !== '' && clientSelectDrp.length === 0 ? 
                          styles.add_form_multiselect_err
                          :
                          styles.add_form_multiselect
                        }/>
        
                  {
                    errors.client !== '' && clientSelectDrp.length === 0 &&
                    <p className='error_form_msg'>
                         {errors.client}
                    </p>
                  }
                  </Form.Group>
        </Col>
         <Col md={6}>
         <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                   By Industry <span>*</span>
                    </Form.Label>
                    <Select
                        isMulti
                        options={indus_arr}
                        value={indusSelectDrp}
                         onChange={handleChangeIndustry}
                        placeholder="Select"
                        className={errors.industry !== '' && indusSelectDrp.length === 0 ? 
                          styles.add_form_multiselect_err
                          :
                          styles.add_form_multiselect
                        }/>
        
                  {
                    errors.industry !== '' && indusSelectDrp.length === 0 &&
                    <p className='error_form_msg'>
                         {errors.industry}
                    </p>
                  }
                  </Form.Group>
        </Col>
    </Row>

    {/* Service,DateRange */}
     <Row>
        <Col md={6}>
         <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                   By Services <span>*</span>
                    </Form.Label>
                    <Select
                        isMulti
                        options={serv_arr}
                        value={servSelectDrp}
                         onChange={handleChangeServ}
                        placeholder="Select"
                        className={errors.service !== '' && servSelectDrp.length === 0 ? 
                          styles.add_form_multiselect_err
                          :
                          styles.add_form_multiselect
                        }/>
        
                  {
                    errors.service !== '' && servSelectDrp.length === 0 &&
                    <p className='error_form_msg'>
                         {errors.service}
                    </p>
                  }
                  </Form.Group>
        </Col>

         <Col md={6}>
         <Form.Group className={styles.add_form_grp}>
             <Form.Label className={styles.add_form_label}>
                   By Date Range <span>*</span>
                    </Form.Label>
        <DateRangePicker onApply={handleEvent} 
                                   //initialSettings={{ startDate: new Date(), endDate: new Date() }}
                                   >
                  <div className={styles.dash_date_range_main_div}>
                   <Form.Control type="text" 
                                className={errors.date_range !== '' && (dateRange.start === '' && dateRange.end === '') ? 
                          styles.dash_date_err
                          :
                          styles.dash_date
                        }
                                placeholder='Select the Date Range'
                                  value={
                                    (dateRange.start !== '' && dateRange.end !== '') ?
                                    `${format(dateRange.start,'dd MMMM yyyy')} to ${format(dateRange.end,'dd MMMM yyyy')}`
                                    : ''
                                  }
                                 />
                  <FaCalendarAlt className={styles.dash_cal_icon}/>
        
              </div>
                  </DateRangePicker>
             {
                    errors.date_range !== '' && (dateRange.start === '' && dateRange.end === '') &&
                    <p className='error_form_msg'>
                         {errors.date_range}
                    </p>
                  }
        </Form.Group>
        </Col>
    </Row>

    <Row>
      <Col md={6}>
      <Form.Group className={styles.add_form_grp}>
        <Form.Label className={styles.add_form_label}>
          By Revenue Range <span>*</span>
        </Form.Label>

        
        <div className={styles.add_form_label}>
          {`₹${range[0]} - ₹${range[1]}`}
        </div>
      
        <RangeSlider
        min={0}
        max={1000000} // ₹10 lakh
        //step={1000}
        rangeSlideOnClick={true}  //allows track click to move the nearest thumb
        //defaultValue={range}
        value={range}
        onInput={handleInput}
        className={styles.search_range}
        //onThumbDragEnd={handleDragEnd}
      />

      {
        errors.revenue_range !== '' && (range[0] === 0 && range[1] === 0) &&
        <p className='error_form_msg'>
          {errors.revenue_range}
        </p>
      }
      </Form.Group>
       
      </Col>
    </Row>

        
          <div className={styles.add_btn_main_div}>
        <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
           Filter
        </button>

      
        </div>
    </div>


    </>
  )
}

export default ActiveClienteleSearchForm
