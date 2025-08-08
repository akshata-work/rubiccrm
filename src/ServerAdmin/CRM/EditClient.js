import React, { lazy, useEffect, useRef, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/CRM/AddClient.module.css'
import { Col, Form, Row,InputGroup, Table } from 'react-bootstrap'
import { AddCRMDesignation } from '../../CommonData/AddCRMDesignation'
import { useLocation, useNavigate } from 'react-router-dom'

import Select from 'react-select';
import useGetIndustries from '../../CustomHooks/useGetIndustries'
import useGetSources from '../../CustomHooks/useGetSources'
import { useSelector } from 'react-redux'
import { AddStatusCRM } from '../../CommonData/AddStatusCRM'



import Scrolltop from '../../CommonComponents/Scrolltop'
import { GetClientDetailAPI } from './GetClientDetailAPI'
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast'
import Loader from '../../CommonComponents/Loader'
import { GetUserList } from '../../CommonFunctions/GetUserList'
import button_loader from '../../assets/button_loader.gif'
import { StateList } from '../../CommonData/StateList'
import { CountryList } from '../../CommonData/CountryList'



const CloseModal = lazy(()=>import('../../CommonModal/CloseModal')) 

function EditClient() {


  //FormData
  const [formData,setFormData] = useState({
      company_name: '',
      industry_type: '',
      website_url: '',
      mobile_no: '',
      email: '',
      phone_no: '',
      number_employee: '',
      gst_no: '',
      source: '',
      referred_by: '',
      refer_name: '',
      service_info:[],
      street: '',
      zip: '',
      city: '',
      state: '',
      country: '1',//By defaulte India slected
      status: '',
      meeting_of_minutes: '',
      remarks: '',
          
      })

      const [selectedOptions, setSelectedOptions] = useState([]);
                //List of users
                                    const [user,setUser] = useState([])
                                    const [reffer_user,setReffer_user] = useState([])
                                    useEffect(()=>{
                                      getUser()
                                    },[])
                                   
                                    const getUser = async() =>
                                    {
                                         try
                                                {
                                                  const res_data = await GetUserList(auth_token);
                                                  //console.log('user list:',res_data)
                                                  if(res_data.status === '1')
                                                  {
                                                   const data = res_data.data.map((val)=>({
                                                     value: val.id,
                                                     label: `${val.first_name} ${val.last_name}`
                                                   }))
                                                    setUser(data)
                                                    setReffer_user(res_data.data)
                                                  }
                                                  else 
                                                  {
                                                    setUser([])
                                                    setReffer_user([])
                                                  }
                                                }
                                                catch(error)
                                                {
                                                   console.error('API error:',error)
                                                }
                                    }

  const [errors,setErrors] = useState({
      company_name: '',
      industry_type: '',
      website_url: '',
      mobile_no: '',
      email: '',
      source: '',
      referred_by: '',
      refer_name: '',
      street: '',
      zip: '',
      city: '',
      state: '',
      country: '',
      assigned_to: '',
      status: '',
  })
  
  //Preffilling the data
  const location = useLocation()
  const [client_id,setClient_id] = useState('')
  useEffect(()=>
    {
      if(location.state !== null)
      {
        const {edit_id_val} = location.state;
        if(edit_id_val !== '')
        {
          get_client_detail(edit_id_val)
          setClient_id(edit_id_val)
        }
        else
        {
           navigate('/view-clients')
        }
      }
    },[location,user])
   
    const auth_token = useSelector((state) => state.crm_authData.token)
    const [loading,setLoading] = useState(false)
    const selected_arr_length = useRef(null)
    const get_client_detail = async (id) =>
    {
       const res_data = await GetClientDetailAPI(id,auth_token)
       if(res_data.status === '1')
       {
           const data = res_data.data
           console.log('data:',data)
           setFormData({
            company_name: data.company_name !== 'undefined' && data.company_name !== null ? data.company_name : '',
            industry_type: data.industry_type !== 'undefined' && data.industry_type !== null ? data.industry_type : '',
            website_url: data.website_url !== 'undefined' && data.website_url !== null ? data.website_url : '',
            mobile_no: data.mobile_no !== 'undefined' && data.mobile_no !== null ? data.mobile_no : '',
            email: data.email !== 'undefined' && data.email !== null ? data.email : '',
            phone_no: data.phone_no !== 'undefined' && data.phone_no !== null ? data.phone_no : '',
            number_employee: data.no_of_employees !== 'undefined' && data.no_of_employees !== null ? data.no_of_employees.toString() : '',
            gst_no: data.gst_no !== 'undefined' && data.gst_no !== null ? data.gst_no : '',
            source: data.source !== 'undefined' && data.source !== null ? data.source : '',
            referred_by: data.referred_by !== 'undefined' && data.referred_by !== null ? data.referred_by : '',
            refer_name: data.referrer_name ? data.referrer_name : '',
            street: data.street !== 'undefined' && data.street !== null ? data.street : '',
            zip: data.pincode !== 'undefined' && data.pincode !== null ? data.pincode : '',
            city: data.city !== 'undefined' && data.city !== null ? data.city : '',
            state: data.state !== 'undefined' && data.state !== null ? getState(data.state,data.country) : '',
            status: data.status !== 'undefined' && data.status !== null ? data.status.toString() : '',
            country: data.country ? data.country : '1', //Check this once fixed from api
            meeting_of_minutes: data.minutes_of_meeting !== 'undefined' && data.minutes_of_meeting !== null ? data.minutes_of_meeting : '',
            remarks: data.remarks !== 'undefined' && data.remarks !== null ? data.remarks : '',
           })
          
           //Assign this once assigned to is fxed from backend
           //Setting multiselect
           if(data.assigned_to)
           {
            
      const service_arr = data.assigned_to.split(',').map(Number);//After converting the string to array if the values inside the array should be number than use .map(Number)
      //console.log('service_arr:',service_arr)
      const serv_final_arr = user.length !== 0 ?
      // Filter service_api_data where id matches an element in array1
      user.filter(item => service_arr.includes(item.value)).map((val)=>({
        value: val.value,
      label: val.label
      }))
      : []
      setSelectedOptions(serv_final_arr)
      selected_arr_length.current = serv_final_arr.length //To keep track the array length
           }

      setLoading(true)
       }
    }

    //Get State
    const getState = (state_id,country_id) =>
    {
      if(state_id && country_id)
      {
        const state_arr_filter = state_arr_list.find((val)=>val.country_id === country_id.toString())
      if(state_arr_filter)
      {
       const state_id_arr = state_arr_filter.state_list.map((val)=>val.value === state_id.toString())
       if(state_id_arr)
       {
        return state_id_arr.value
       }
      }
      else
      {
        return ''
      }
      }
      else
      {
         return ''
      }
    }
  //OnChange
   const state_arr_list = StateList
   const [clear_check,setClear_check] = useState(true)
  const handleChange = (e) =>
  {
      const {name,value} = e.target
      setClear_check(value !== '' ? false : true)
      const newData = {...formData}
      const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case

      if(name !== 'website_url')
      {
        if(urlPattern.test(value))
        {
          setFormData({
            ...formData,
            [name]: ''
         })
        }
        else
        { 
      if((name === 'phone_no') || (name === 'mobile_no') || 
         (name === 'number_employee') || (name === 'zip'))
       {
           const val = e.target.value.replace(/[^0-9]/g,'')
           //newData[name] = val;
           setFormData({
              ...formData,
              [name]: val
           })
       }
       else if(name === 'referred_by')
       {
            if(value === '0')
            {
              setFormData({
                ...formData,
                [name]: value
             })
            }
            else
            {
              setFormData({
                ...formData,
                [name]: value,
                refer_name: ''
             })
            }
        }
        else if(name === 'country')
    {
      if(state_arr_list.length !== 0)
      {
         const state_arr_filter = state_arr_list.find((val)=>val.country_id === value)
         //console.log('state_arr_filter:',state_arr_filter)
      if(state_arr_filter)
      {
       setState_arr(state_arr_filter.state_list)
      }
      else
      {
        setState_arr([])
      }
      }
      setFormData({
                ...formData,
                [name]: value
             })
    }
       else
       {
           //newData[name] = value;
           setFormData({
              ...formData,
              [name]: value
           })
       }
      }
      }
      else
      {
        setFormData({
          ...formData,
          [name]: value
       })
      }

       //Clearing errors
       if(!!errors[name])
       {
           setErrors({
               ...errors,
               [name]: null
           })
       }
  }



  //Submitt
  //Acess reg_id
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const navigate = useNavigate()
  const [api_err,setApi_err] = useState('')
  //Toast
  const [toast_show,setToast_show] = useState(false)
  const [save_check,setSave_check] = useState(false)
  const save_fun = async () =>
  {
    setSave_check(true)
      if (validateForm()) //If returning true than submits
      {
        const res_body = {
            reg_id: parseInt(reg_id),
            company_name: formData.company_name,
            industry_type: formData.industry_type,
            website_url: formData.website_url,
            email: formData.email,
            mobile_no: formData.mobile_no,
            phone_no: formData.phone_no,
            no_of_employees: parseInt(formData.number_employee),
            //annual_revenue: formData.annual_revenue.replace('₹',''),
            gst_no: formData.gst_no,
            source: formData.source,
            referred_by: formData.referred_by,
            referrer_name: formData.refer_name,
            street: formData.street,
            city: formData.city,
            state: formData.state,
            country: formData.country, //Uncomment this once added in api
            pincode: formData.zip,
            assigned_to: selectedOptions.map((val)=>val.value).toString(),
            minutes_of_meeting: formData.meeting_of_minutes,
            remarks: formData.remarks,
            status: formData.status
        }
        //console.log('res_body:',res_body)
        try
          {
            const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/edit/${client_id}`,{
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
                'x-auth-token': auth_token
              },
              body: JSON.stringify(res_body)
            })
            const res_data = await response.json()
           // console.log('res_data:',res_data)
            if(res_data.status === '1')
              {
                setSave_check(false)
                setToast_show(true);
                setApi_err(res_data.message)
                navigate('/cilent-details',{
                  state:{
                      client_id: client_id
                  }
               })
              }
              else
              {
                setSave_check(false)
                setToast_show(true);
                setApi_err(res_data.message)
              }
          }
          catch(error)
          {
            console.error('Application error:',error)
          }
              
      } 
      else
      {
        setSave_check(false)
      }
  }

  const validateForm = () => {
      const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
      const urlPattern = /^(https?:\/\/)?(www\.)?[\w\-]+\.[a-z]{2,}(\/[^\s]*)?$/i;  // 'i' flag added for case
      const newErrors = {
          company_name: formData.company_name ? '' : 'Company name is required',
          industry_type: formData.industry_type ? '' : 'Industry type is required',
          website_url: formData.website_url !== '' &&  !urlPattern.test(formData.website_url) ?
                        'Valid website url is needed' : '',
          mobile_no: formData.mobile_no === '' ? 'Mobile No is required' : 
                     formData.mobile_no !== '' && formData.mobile_no.length < 10 ? 'Valid Mobile No is required' : '',
          email: formData.email === '' ? 'Email is required' : 
                 formData.email !== '' && formData.email.match(emailFormat) === null ? 'Valid Email is required' : '',
          phone_no: formData.phone_no !== '' && formData.phone_no.length < 10 ? 'Valid Phone is required' : '',
          source: formData.source ?  '' : 'Source is required',
          // coordination_info: formData.coordination_info.map((info) => ({
          //     full_name: info.full_name ? '' : 'Full name is required',
          //     email: info.email === '' ? 'Email is required' : 
          //            info.email !== '' && info.email.match(emailFormat) === null ? 'Valid Email is required' : '',
          //     phone: info.phone === '' ? 'Phone is required' : info.phone !== '' && info.phone.length < 10 ? 'Valid Phone is required' : '',
          //     dob: info.dob ? '' : 'Date of birth is required',
          //     designation: info.designation ? '' : 'Designation is required',
          // })),
          services: formData.services === '' && formData.service_info.length === 0 ? 'Please search for the service and add services' : '',
          street: formData.street ? '' : 'Street is required',
          zip: formData.zip === '' ? 'Zip Code is required' : 
               formData.zip !== '' && formData.zip.length < 6 ? 'Valid Zip Code is required' : '',
          city: formData.city ? '' : 'City is required',
          state: formData.state ? '' : 'State is required',
          country: formData.country ? '' : 'Country is required',
          assigned_to: selectedOptions.length !== 0 ? '' : 'Assigned to is required',
          status: formData.status ? '' : 'Status is required',
      };
  
      setErrors(newErrors);
  
      // Check if there are no errors
      return Object.values(newErrors).every( //every returns tru if the conditon are met condition is value === ''
          (value) =>
              value === '' || // For single fields it checks that there is no error meaning the value is ''
              (Array.isArray(value) && value.every((item) => //isArray checks that the value is Array and
                  Object.values(item).every((val) => val === '')
              )) // For arrays like coordination_info and service_info
      );
  };


  //Close Modal
  const [close_modal,setClose_modal] = useState(false)
   const close_fun = () =>
   {
      
        //if(CheckFeild(formData) || selectedOptions.length === 0) //all feilds are empty
        if((clear_check) &&
           selectedOptions.length === selected_arr_length.current)
        {
          navigate('/view-clients')
        }
        else
        {
          setClose_modal(true)
        }
   }

   //Industry
   const industry_arr = useGetIndustries()

   //Source
   const source_arr = useGetSources()

   //Status
   const status_arr = AddStatusCRM

   //States
      const [state_arr,setState_arr] = useState([])
      useEffect(()=>{
       if(formData.country && state_arr_list.length !== 0)
       {
         const state_arr_filter = state_arr_list.find((val)=>val.country_id === formData.country)
         if(state_arr_filter)
         {
          setState_arr(state_arr_filter.state_list)
         }
         else
         {
           setState_arr([])
         }
         
       }
      },[])

   //Country
   const country_arr = CountryList

  return (
    <>
    {
      loading ?
      <>
      <div className={styles.add_lead_main_div}>
         {/* Top Bar */}
         <div className={styles.add_top_bar_main_div}>
        <p>
        Edit Client
        </p>

        <div className='d-flex gap-2'>
            {/* Cancel */}
            <button className={`${styles.crm_export_btn} tbl_filter_btn`}
                    //className={styles.add_cancel_save_new_btn}
                    onClick={()=>close_fun()}>
                Cancel
            </button>

            {/* Save */}
            <button className={`${styles.crm_add_new_btn} tbl_add_btn`}
                    //className={styles.add_save_btn} 
                    style={{pointerEvents : save_check ? 'none' : 'auto'}}
                    onClick={()=>save_fun()}>
               {
               save_check ? 
               <img src={button_loader} alt='loader' className='button_loader'/>
               :
               'Save'
               } 
            </button>
        </div>
        </div>
        {/* End of Top Bar */}


         {/* Form */}
         <div className={styles.add_form_main_div}>
        {/* Client info */}
        <>
        <p className={styles.add_form_subtitle}>
        Client Information
        </p>
        <Row className='mb-3'>
          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Company Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='company_name'
                          placeholder='Enter Company Name'
                          className={styles.add_form_input}
                          value={formData.company_name}
                          onChange={(e)=> handleChange(e)}
                           isInvalid={!!errors.company_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.company_name}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Industry Type <span>*</span>
            </Form.Label>
            <Form.Select name='industry_type'
                         className={styles.add_form_input}
                         value={formData.industry_type}
                         style={{ color: formData.industry_type === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.industry_type === "" ? "13px" : "16px",
                          fontWeight: formData.industry_type === "" ? "300px" : "400", }} // Apply red color if placeholder is selected
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.industry_type}>
                        <option value='' disabled>Select</option>
                        {
                          ((industry_arr.length !== 0) &&
                           (industry_arr.filter((val)=>val.status ? val.status !== 0 : val).length !== 0)) ?
                          industry_arr.filter((val)=>val.status ? val.status !== 0 : val).map((val,index) => {
                            return <option value={val.id} key={index}>{val.industry_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.industry_type}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>
         
          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Website URL
            </Form.Label>
            <Form.Control type='text'
                          name='website_url'
                          placeholder='Enter Website URL'
                          className={styles.add_form_input}
                          value={formData.website_url}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.website_url}/>
            <Form.Control.Feedback type='invalid'>
                {errors.website_url}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

         

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Mobile No <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='mobile_no'
                          maxLength={10}
                          placeholder='Enter Mobile No'
                          className={styles.add_form_input}
                          value={formData.mobile_no}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.mobile_no}/>
            <Form.Control.Feedback type='invalid'>
                {errors.mobile_no}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Email <span>*</span>
            </Form.Label>
            <Form.Control type='email'
                          name='email'
                          placeholder='Enter Email'
                          className={styles.add_form_input}
                          value={formData.email}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.email}/>
            <Form.Control.Feedback type='invalid'>
                {errors.email}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Phone No
            </Form.Label>
            <Form.Control type='text'
                          name='phone_no'
                          maxLength={10}
                          placeholder='Enter Phone No'
                          className={styles.add_form_input}
                          value={formData.phone_no}
                          onChange={(e)=> handleChange(e)}/>
          </Form.Group>
          </Col>

         

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Number of Employees
            </Form.Label>
            <Form.Control type='text'
                          name='number_employee'
                          placeholder='Enter Number of Employees'
                          className={styles.add_form_input}
                          value={formData.number_employee}
                          onChange={(e)=> handleChange(e)}/>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            GST No.
            </Form.Label>
            <Form.Control type='text'
                          name='gst_no'
                          placeholder='Enter GST No.'
                          className={styles.add_form_input}
                          value={formData.gst_no}
                          onChange={(e)=> handleChange(e)}/>
          </Form.Group>
          </Col>
          
          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Source <span>*</span>
            </Form.Label>
            <Form.Select name='source'
                         className={styles.add_form_input}
                         value={formData.source}
                         style={{ color: formData.source === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.source === "" ? "13px" : "16px",
                          fontWeight: formData.source === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.source}>
                        <option value='' disabled>Select</option>
                        {
                          source_arr.length !== 0 ?
                          source_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.source_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.source}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Referred By
            </Form.Label>
            <Form.Select name='referred_by'
                         className={styles.add_form_input}
                         value={formData.referred_by}
                         style={{ color: formData.referred_by === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.referred_by === "" ? "13px" : "16px",
                          fontWeight: formData.referred_by === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.referred_by}>
                        <option value='' disabled>Select</option>
                         {
                      reffer_user.length !== 0 ?
                      <>
                       {
                         reffer_user.map((val,index)=>{
                        return <option value={val.id} key={index}>{val.first_name} {val.last_name}</option>
                      })
                       }
                       <option value='0'>Other</option>
                      </>
                      :
                      <option value='' disabled>0 Data</option>
                     }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.referred_by}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          {
            formData.referred_by === '0' &&
           <Col lg={4} md={6}>
             <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Referrer Name 
            </Form.Label>
            <Form.Control type='text'
                          name='refer_name'
                          placeholder='Enter Referrer Name'
                          className={styles.add_form_input}
                          value={formData.refer_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.refer_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.refer_name}
            </Form.Control.Feedback>
          </Form.Group>
           </Col>
          }

        </Row>
        </>
        {/* End Client info */}


        {/* Divider */}
        <div className={styles.add_divider}></div>

        {/* Address Information  */}
        <>
        <p className={styles.add_form_subtitle}>
        Address Information
        </p>
        <Row>
          <Col lg={12} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Street <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='street'
                          placeholder='Enter Street'
                          className={styles.add_form_input}
                          value={formData.street}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.street}/>
            <Form.Control.Feedback type='invalid'>
                {errors.street}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>
          </Row>

          <Row className='mb-3'>
             <Col lg={3} md={6}>
                    <Form.Group className={styles.add_form_grp}>
                      <Form.Label className={styles.add_form_label}>
                      Country <span>*</span>
                      </Form.Label>
                      <Form.Select name='country'
                                   className={styles.add_form_input}
                                   value={formData.country}
                                   style={{ color: formData.country === "" ? "#CBCBCB" : "#000000",
                                    fontSize: formData.country === "" ? "13px" : "16px",
                                    fontWeight: formData.country === "" ? "300px" : "400", }}
                                    onChange={(e)=> handleChange(e)}
                                    isInvalid={!!errors.country}>
                                  <option value='' disabled>Select</option>
                                  {
                                    country_arr.length !== 0 ?
                                    country_arr.map((val,index)=>{
                                      return <option value={val.value} key={index}>{val.name}</option>
                                    })
                                    :
                                    <option value='' disabled>0 Data</option>
                                  }
                                  
                      </Form.Select>
                      <Form.Control.Feedback type='invalid'>
                          {errors.country}
                      </Form.Control.Feedback>
                    </Form.Group>
                    </Col>

          

          <Col lg={3} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            State <span>*</span>
            </Form.Label>
            <Form.Select name='state'
                         className={styles.add_form_input}
                         value={formData.state}
                         style={{ color: formData.state === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.state === "" ? "13px" : "16px",
                          fontWeight: formData.state === "" ? "300px" : "400",  }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.state}>
                        <option value='' disabled>Select</option>
                        {
                          state_arr.length !== 0 ?
                          state_arr.map((val,index)=>{
                            return <option value={val.value} key={index}>{val.name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.state}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={3} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            City <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='city'
                          placeholder='Enter City'
                          className={styles.add_form_input}
                          value={formData.city}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.city}/>
            <Form.Control.Feedback type='invalid'>
                {errors.city}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

         

          <Col lg={3} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Pincode <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='zip'
                          maxLength={6}
                          placeholder='Enter Pincode'
                          className={styles.add_form_input}
                          value={formData.zip}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.zip}/>
            <Form.Control.Feedback type='invalid'>
                {errors.zip}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

        </Row>
        </>
        {/* End Address Information  */}

          {/* Divider */}
          <div className={styles.add_divider}></div>

        {/* Additional Information */}
        <>
        <p className={styles.add_form_subtitle}>
        Additional Information 
        </p>
       
          <Row>
          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Assigned To <span>*</span>
            </Form.Label>
            <Select
                isMulti
                options={user}
                value={selectedOptions}
                onChange={setSelectedOptions}
                placeholder="Select"
                className={errors.assigned_to !== '' && selectedOptions.length === 0 ? 
                  styles.add_form_multiselect_err
                  :
                  styles.add_form_multiselect
                }/>

          {
            errors.assigned_to !== '' && selectedOptions.length === 0 &&
            <p className='error_form_msg'>
                 {errors.assigned_to}
            </p>
          }
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Status <span>*</span>
            </Form.Label>
            <Form.Select name='status'
                         className={styles.add_form_input}
                         value={formData.status}
                         style={{ color: formData.status === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.status === "" ? "13px" : "16px",
                          fontWeight: formData.status === "" ? "300px" : "400",  }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.status}>
                        <option value='' disabled>Select</option>
                        {
                          status_arr.length !== 0 ?
                          status_arr.map((val,index)=>{
                            return <option value={val.value} key={index}>{val.name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.status}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

        </Row>
        
        <Row>
          <Col lg={12}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Meeting of Minutes
            </Form.Label>
            <Form.Control as='textarea'
                          rows={3}
                          name='meeting_of_minutes'
                          placeholder='Enter Meeting of Minutes'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.meeting_of_minutes}
                          onChange={(e)=> handleChange(e)}/>
          </Form.Group>
          </Col>

          </Row>

        <Row>
          <Col lg={12}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
             Remarks
            </Form.Label>
            <Form.Control as='textarea'
                          rows={5}
                          name='remarks'
                          placeholder='Enter Remarks'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.remarks}
                          onChange={(e)=> handleChange(e)}/>
          </Form.Group>
          </Col>

          </Row>
        </>
        {/* End of Additinal Information */}

        </div>
        {/* End of Form */}
      </div>
      
      {/* Scroll Top */}
      <Scrolltop/>
      {/* {console.log('errors:',errors)}
      {console.log('formData:',formData)} */}

      {/* Modal */}
      {
        close_modal &&
        <CloseModal
         show={close_modal}
         onHide={()=>setClose_modal(false)}
         path="/view-clients"
         name='edit'
         />
      }

      {/* Toast */}
                    <MessageToast
                          show={toast_show}
                          setShow={setToast_show}
                          api_msg={api_err}
                    />
      {/* End of Modal */}
      {/* {console.log('formData:',formData)} */}
      {/* {console.log('service_save:',service_save)} */}
      </>
      :
      <Loader/>
    }
    </>
  )
}

export default EditClient
