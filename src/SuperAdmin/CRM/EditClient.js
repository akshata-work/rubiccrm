import React, { lazy, useEffect, useRef, useState } from 'react'

//Css
import styles from '../styles/CRM/AddClient.module.css'
import { Col, Form, Row,InputGroup, Table } from 'react-bootstrap'
import { AddCRMDesignation } from '../../CommonData/AddCRMDesignation'
import { useLocation, useNavigate } from 'react-router-dom'

import Select from 'react-select';
import useGetIndustries from '../../CustomHooks/useGetIndustries'
import useGetSources from '../../CustomHooks/useGetSources'
import { useSelector } from 'react-redux'
import { AddStatusCRM } from '../../CommonData/AddStatusCRM'


//Icons
import { IoSearch } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import { AddPayScale } from '../../CommonData/AddPayScale'
import Scrolltop from '../../CommonComponents/Scrolltop'
import { GetClientDetailAPI } from './GetClientDetailAPI'
import MessageToast from '../CommonComponent/MessageToast'
import Loader from '../../CommonComponents/Loader'
import { CheckFeild } from './CommonFunction/CheckFeild'



const CloseModal = lazy(()=>import('../../CommonModal/CloseModal')) 
const AddServices = lazy(()=>import('./ServiceModal/AddServices')) 
const EditServices = lazy(()=>import('./ServiceModal/EditServices')) 

function EditClient() {

  const desg_data = AddCRMDesignation

  //FormData
  const [formData,setFormData] = useState({
      company_name: '',
      industry_type: '',
      website_url: '',
      mobile_no: '',
      email: '',
      phone_no: '',
      number_employee: '',
      annual_revenue: '',
      gst_no: '',
      source: '',
      referred_by: '',
      // coordination_info:[
      //     {
      //         full_name: '',
      //         email: '',
      //         phone: '',
      //         dob: '',
      //         designation: '',
      //     }
      // ],
      services: '',
      service_info:[],
      street: '',
      zip: '',
      city: '',
      state: '',
      status: '',
      meeting_of_minutes: '',
      remarks: '',
          
      })

      const [selectedOptions, setSelectedOptions] = useState([]);
              const service_data = [
                  { value: '1', label: 'Vikash Kumar' },
                  { value: '2', label: 'Preeti Savant' },
                  { value: '3', label: 'Amit' },
              ];

  const [errors,setErrors] = useState({
      company_name: '',
      industry_type: '',
      website_url: '',
      mobile_no: '',
      email: '',
      phone_no: '',
      number_employee: '',
      annual_revenue: '',
      gst_no: '',
      source: '',
      referred_by: '',
      // coordination_info:[
      //     {
      //         full_name: '',
      //         email: '',
      //         phone: '',
      //         dob: '',
      //         designation: '',
      //     }
      // ],
      services: '',
      street: '',
      zip: '',
      city: '',
      state: '',
      assigned_to: '',
      status: '',
      meeting_of_minutes: '',
      remarks: '',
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
    },[location])
   
    const auth_token = useSelector((state) => state.crm_authData.token)
    const [loading,setLoading] = useState(false)
    const get_client_detail = async (id) =>
    {
       const res_data = await GetClientDetailAPI(id,auth_token)
       if(res_data.status === '1')
       {
           const data = res_data.data
           //console.log('data:',data)
           setFormData({
            company_name: data.company_name !== 'undefined' && data.company_name !== null ? data.company_name : '',
            industry_type: data.industry_type !== 'undefined' && data.industry_type !== null ? data.industry_type : '',
            website_url: data.website_url !== 'undefined' && data.website_url !== null ? data.website_url : '',
            mobile_no: data.mobile_no !== 'undefined' && data.mobile_no !== null ? data.mobile_no : '',
            email: data.email !== 'undefined' && data.email !== null ? data.email : '',
            phone_no: data.phone_no !== 'undefined' && data.phone_no !== null ? data.phone_no : '',
            number_employee: data.no_of_employees !== 'undefined' && data.no_of_employees !== null ? data.no_of_employees.toString() : '',
            annual_revenue: data.annual_revenue !== 'undefined' && data.annual_revenue !== null ? `₹${data.annual_revenue}` : '',
            gst_no: data.gst_no !== 'undefined' && data.gst_no !== null ? data.gst_no : '',
            source: data.source !== 'undefined' && data.source !== null ? data.source : '',
            referred_by: data.referred_by !== 'undefined' && data.referred_by !== null ? data.referred_by : '',
           // coordination_info: data.contacts !== 'undefined' && data.contacts !== null ? data.contacts : [],
            services: '',
            service_info: data.services !== 'undefined' && data.services !== null ?
            data.services.map((val)=>({ //Time been pass this way later need to change
              service_name: val.service_name !== 'undefined' && val.service_name !== null ? val.service_name : '',
              sub_services: val.service_name !== 'undefined' && val.service_name !== null ? val.service_name : '',
              pay_cycle: val.pay_cycle !== 'undefined' && val.pay_cycle !== null ? val.pay_cycle : '',
              starting_date: val.starting_date !== 'undefined' && val.starting_date !== null ? val.starting_date : '',
              timelines: "",
              cost: val.cost !== 'undefined' && val.cost !== null ? `₹${val.cost}` : '',
            })) : [],
            street: data.street !== 'undefined' && data.street !== null ? data.street : '',
            zip: data.pincode !== 'undefined' && data.pincode !== null ? data.pincode : '',
            city: data.city !== 'undefined' && data.city !== null ? data.city : '',
            state: data.state !== 'undefined' && data.state !== null ? data.state : '',
            status: data.status !== 'undefined' && data.status !== null ? data.status.toString() : '',
            meeting_of_minutes: data.minutes_of_meeting !== 'undefined' && data.minutes_of_meeting !== null ? data.minutes_of_meeting : '',
            remarks: data.remarks !== 'undefined' && data.remarks !== null ? data.remarks : '',
           })
          
           //Assign this once assigned to is fxed from backend
           //Setting multiselect
      const service_arr = data.assigned_to.split(',')
      const serv_final_arr = service_data.length !== 0 ?
      // Filter service_api_data where id matches an element in array1
      service_data.filter(item => service_arr.includes(item.value)).map((val)=>({
        value: val.value,
      label: val.label
      }))
      : []
      setSelectedOptions(serv_final_arr)

      setLoading(true)

      // setErrors({
      //   company_name: '',
      //   industry_type: '',
      //   website_url: '',
      //   mobile_no: '',
      //   email: '',
      //   phone_no: '',
      //   number_employee: '',
      //   annual_revenue: '',
      //   gst_no: '',
      //   source: '',
      //   referred_by: '',
      //   coordination_info:data.contacts !== 'undefined' && data.contacts !== null ?
      //   data.contacts.map((val)=> ({
      //     full_name: '',
      //     email: '',
      //     phone: '',
      //     dob: '',
      //     designation: ''
      //   })) : {
      //     full_name: '',
      //     email: '',
      //     phone: '',
      //     dob: '',
      //     designation: ''
      //   },
      //   services: '',
      //   street: '',
      //   zip: '',
      //   city: '',
      //   state: '',
      //   assigned_to: '',
      //   status: '',
      //   meeting_of_minutes: '',
      //   remarks: '',
      // })
       }
    }
  //OnChange
  const handleChange = (e) =>
  {
      const {name,value} = e.target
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
       else if(name === 'annual_revenue')
       {
           if(value === '')
               {
                   //newData[name] = '';
                   setFormData({
                      ...formData,
                      [name]: ''
                   })
                 return
               }
               else
               {
                 const numericValue = e.target.value.replace(/[^0-9.]/g, "");
                 if ((numericValue.match(/\./g) || []).length > 1) {
                   e.target.value = ''
                   return; // Prevent the change if there's more than one dot
                 }
                 else
                 {
                   //newData[name] = numericValue;
                   setFormData({
                      ...formData,
                      [name]: `₹${numericValue}`
                   })
                 }
   
               }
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

//   //Add_forms
//   const handleChange_multiForms = (e,form_name,id) =>
//   {
//      const {name,value} = e.target
//      const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case

//      if(form_name === 'coordination')
//      {

//      if(urlPattern.test(value))
//       {
//         setFormData((prevData)=>({
//           ...prevData,
//           coordination_info: prevData.coordination_info.map((form_val,index)=>
//               id === index ? {...form_val,[name]: ''} : form_val
//           )
//         }))
//       }
//       else
//       {
//       if(name === 'phone')
//        {
//         const val = e.target.value.replace(/[^0-9]/g,'')
//         setFormData((prevData)=>({
//           ...prevData,
//           coordination_info: prevData.coordination_info.map((form_val,index)=>
//               id === index ? {...form_val,[name]: val} : form_val
//           )
//         }))
//         }
//        else
//        {
//          setFormData((prevData)=>({
//           ...prevData,
//           coordination_info: prevData.coordination_info.map((form_val,index)=>
//               id === index ? {...form_val,[name]: value} : form_val
//           )
//           }))
//        }
//       }
//        //Clearing the errors
//        if (errors.coordination_info && errors.coordination_info[id]?.[name]) {
//           setErrors((prevData) => ({
//               ...prevData,
//               coordination_info: prevData.coordination_info.map((form_val, index) =>
//                   id === index ? { ...form_val, [name]: '' } : form_val
//               )
//           }));
//       }
//      }
    
//   }
  
//   //Add Forms
//  const add_form_fun = (form_name) =>
//  {
//   if(form_name === 'coordination')
//   {
//      setFormData((prevData)=>({
//       ...prevData,
//       coordination_info: [
//           ...prevData.coordination_info,
//           {
//               full_name: '',
//               email: '',
//               phone: '',
//               dob: '',
//               designation: '',
//           }
//       ]
//      }))

//      //Because error need to be set for the index also
//      setErrors((prevErrors) => ({
//       ...prevErrors,
//       coordination_info: [
//           ...prevErrors.coordination_info,
//           {
//               full_name: '',
//               email: '',
//               phone: '',
//               dob: '',
//               designation: '',
//           }
//       ]
//   }));
//   }
//  }

//  //Cancel Form
//  const cancel_form_fun = (form_name,id) =>
//  {
//   if(form_name === 'coordination')
//   {
//     if(formData.coordination_info.length !== 1)
//     {
//       setFormData((prevData)=>({
//         ...prevData,
//         coordination_info: prevData.coordination_info.filter((val,index)=>index!==id)
//       }))

//     }
//   }
//  }
//   // End of Add Forms


  //Submitt
  //Acess reg_id
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const navigate = useNavigate()
  const [api_err,setApi_err] = useState('')
  //Toast
  const [toast_show,setToast_show] = useState(false)
  const save_fun = async () =>
  {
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
            annual_revenue: formData.annual_revenue.replace('₹',''),
            gst_no: formData.gst_no,
            source: formData.source,
            referred_by: formData.referred_by,
            street: formData.street,
            city: formData.city,
            state: formData.state,
            pincode: formData.zip,
            assigned_to: selectedOptions.map((val)=>val.value).toString(),
            lead_id: 0,
            minutes_of_meeting: formData.meeting_of_minutes,
            remarks: formData.remarks,
            current_revenue: get_total_cost(),
           // contact_persons: formData.coordination_info,
            services: formData.service_info.map((val)=>({ //Time been pass this way later need to change
              service_name: 1,//Time beign
              pay_cycle: val.pay_cycle,
              starting_date: val.starting_date,
              timelines: "6 months engagement",
              cost: val.cost.replace('₹','')
            })),
            //status: formData.status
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
            //console.log('res_data:',res_data)
            if(res_data.status === '1')
              {
               navigate('/view-clients')
              }
              else
              {
                setToast_show(true);
                setApi_err(res_data.message)
              }
           // navigate('/view-clients')
          }
          catch(error)
          {
            console.error('Application error:',error)
          }
              
      } 
  }

  const validateForm = () => {
      const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
      const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
      const newErrors = {
          company_name: formData.company_name ? '' : 'Company name is required',
          industry_type: formData.industry_type ? '' : 'Industry type is required',
          website_url: formData.website_url === '' ? 'Website URL is required' : 
                        formData.website_url !== '' &&  !urlPattern.test(formData.website_url) ?
                        'Valid website url is needed' : '',
          mobile_no: formData.mobile_no === '' ? 'Mobile No is required' : 
                     formData.mobile_no !== '' && formData.mobile_no.length < 10 ? 'Valid Mobile No is required' : '',
          email: formData.email === '' ? 'Email is required' : 
                 formData.email !== '' && formData.email.match(emailFormat) === null ? 'Valid Email is required' : '',
          phone_no: formData.phone_no === '' ? 'Phone is required' : 
                    formData.phone_no !== '' && formData.phone_no.length < 10 ? 'Valid Phone is required' : '',
          number_employee: formData.number_employee ? '' : 'Number of employees is required',
          annual_revenue: formData.annual_revenue === '' 
                          || formData.annual_revenue === '.' || 
                          formData.annual_revenue === '₹.' || formData.annual_revenue === '₹' ? 
                          'Annual revenue is required' : '',
          gst_no: formData.gst_no ? '' : 'GST number is required',
          source: formData.source ?  '' : 'Sorce is required',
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
          assigned_to: selectedOptions.length !== 0 ? '' : 'Assigned to is required',
          status: formData.status ? '' : 'Status is required',
          meeting_of_minutes: formData.meeting_of_minutes ? '' : 'Meeting of Minutes is required',
          remarks: formData.remarks ? '' : 'Remarks are required',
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

  //Total Cost
  const get_total_cost = () =>
  {
      const total = formData.service_info.reduce((sum, amt) => amt.cost !== '' && amt.cost !== '.' && amt.cost !== '₹.' && amt.cost !== '₹' ? 
      sum + parseFloat(amt.cost.replace('₹','')) : 
      sum, 0).toFixed(2);
      return total
  }

  //Close Modal
  const [close_modal,setClose_modal] = useState(false)
   const close_fun = () =>
   {
      
        if(CheckFeild(formData) || selectedOptions.length === 0) //all feilds are empty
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

   //Search Services
   const search_service_bar_ref = useRef(null)
   const search_service_list_ref = useRef(null)
   const [search_service,setSearch_service] = useState(false)

   const handleChange_search_service = (e) =>
   {
      const {name,value} = e.target
      const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case

        if(urlPattern.test(value))
        {
          setFormData({
            ...formData,
            [name]: ''
         })
        }
        else
        { 
          setFormData({
            ...formData,
            [name]: value
         })

         //Displaying the list
         if(value !== '')
         {
          search_service_list_ref.current.classList.add(styles.service_list_display_div)
          setSearch_service(!search_service)
         }
         else
         {
         search_service_list_ref.current.classList.remove(styles.service_list_display_div)
         setSearch_service(!search_service)
         }
      }

       //Clearing errors
       if(!!errors[name])
       {
           setErrors({
               ...errors,
               [name]: ''
           })
       }
   }

   //Onclick outside removing the drp
   const handleClickOutside = (event) =>
   {
    if(
      search_service_bar_ref.current && !search_service_bar_ref.current.contains(event.target) &&
      search_service_list_ref.current && !search_service_list_ref.current.contains(event.target)
      )
      {
        search_service_list_ref.current.classList.remove(styles.service_list_display_div)
      }
   }

   useEffect(()=>{
    if(search_service)
    {
      document.addEventListener('mousedown',handleClickOutside)
    }
    else
    {
      document.removeEventListener('mousedown',handleClickOutside)
    }
   },[search_service])
   
   const [service_modal,setService_modal] = useState()
   const [service_id,setService_id] = useState()
   const [service_save,setService_save] = useState(false)
   const service_details_fun = (id) =>
   {
    setService_modal(true)
    setService_id(id)
   }
  //  End of Search Services

  //Pay Cycle
  const pay_cycle_arr = AddPayScale
  const getPayCycle = (name) =>
  {
    if(pay_cycle_arr.length !== 0)
    {
      const result = pay_cycle_arr.filter((val)=>val.value === name)
      return result[0].name
    }
  }

  //Delete Service
  const delete_service_info = (id) =>
  {
    const deleted_id_arr = formData.service_info.filter((val,index) => index !== id)
    console.log('deleted_id_arr',deleted_id_arr)
    setFormData((prevData)=>({
      ...prevData,
      service_info: deleted_id_arr
     }))
  }

  //Edit service
  const [edit_modal,setEdit_modal] = useState(false)
  const [edit_id,setEdit_id] = useState()
  const edit_service_info = (id) =>
  {
    setEdit_modal(true)
    setEdit_id(id)
  }

  return (
    <>
    {
      loading ?
      <>
      <div className={styles.add_lead_main_div}>
         {/* Top Bar */}
         <div className={styles.add_top_bar_main_div}>
        <p>
        Add New Client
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
                    onClick={()=>save_fun()}>
                Save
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
                          industry_arr.length !== 0 &&
                          industry_arr.map((val,index) => {
                            return <option value={val.id} key={index}>{val.industry_name}</option>
                          })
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
            Website URL <span>*</span>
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
            Phone No <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='phone_no'
                          maxLength={10}
                          placeholder='Enter Phone No'
                          className={styles.add_form_input}
                          value={formData.phone_no}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.phone_no}/>
            <Form.Control.Feedback type='invalid'>
                {errors.phone_no}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

         

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Number of Employees <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='number_employee'
                          placeholder='Enter Number of Employees'
                          className={styles.add_form_input}
                          value={formData.number_employee}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.number_employee}/>
            <Form.Control.Feedback type='invalid'>
                {errors.number_employee}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Annual Revenue <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='annual_revenue'
                          placeholder='Enter Annual Revenue'
                          className={styles.add_form_input}
                          value={formData.annual_revenue}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.annual_revenue}/>
            <Form.Control.Feedback type='invalid'>
                {errors.annual_revenue}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            GST No. <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='gst_no'
                          placeholder='Enter GST No.'
                          className={styles.add_form_input}
                          value={formData.gst_no}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.gst_no}/>
            <Form.Control.Feedback type='invalid'>
                {errors.gst_no}
            </Form.Control.Feedback>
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
                          source_arr.length !== 0 &&
                          source_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.source_name}</option>
                          })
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
            <Form.Control type='text'
                          name='referred_by'
                          placeholder='Enter Referred By'
                          className={styles.add_form_input}
                          value={formData.referred_by}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.referred_by}/>
            <Form.Control.Feedback type='invalid'>
                {errors.referred_by}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

        </Row>
        </>
        {/* End Client info */}

         {/* Divider */}
         <div className={styles.add_divider}></div>

         

         {/* Service Information */}
         <>
        <p className={styles.add_form_subtitle}>
        Service Information
        </p>
        {/* Service Search bar */}
        <div className={styles.service_search_main_div}>
        <Form.Group className={styles.add_form_grp}>
        <Form.Label className={styles.add_form_label}>
          Service <span>*</span>
        </Form.Label>
        <InputGroup className={styles.search_service_input_group}>
        <InputGroup.Text style={{borderColor: errors.services !== ''  ? '#dc3545' : '#DCE0E4'}}>
        <IoSearch/>
        </InputGroup.Text>
          <Form.Control type='text'
                        name='services'
                        placeholder='Search our services'
                        className={styles.add_form_input}
                        style={{borderColor: errors.services !== ''  ? '#dc3545' : '#DCE0E4'}}
                        value={formData.services}
                        onChange={(e)=> handleChange_search_service(e)}
                        ref={search_service_bar_ref}
                        isInvalid={!!errors.services}/>
        <Form.Control.Feedback type='invalid'>
          {errors.services}
        </Form.Control.Feedback>
      </InputGroup>
        </Form.Group>
        {/* Service List */}
        
        <div className={styles.service_list_div} ref={search_service_list_ref}>
           {/* Div 1 */}
           <div className={styles.service_list_content_div}>
            <p className={styles.service_name}
               onClick={()=>service_details_fun(1)}>
              Hosting
            </p>
            
            <p className={styles.service_info}>
            AWS | Godaddy | Hostingar
            </p>
           </div>

            {/* Div 2 */}
            <div className={styles.service_list_content_div}>
            <p className={styles.service_name}
               onClick={()=>service_details_fun(2)}>
            Digital Marketing
            </p>
            
            <p className={styles.service_info}>
            SEO | Video | Marketing
            </p>
           </div>
        </div>
        </div>
        {
           formData.service_info.length !== 0 &&
           <>
           <div className={styles.list_service_main_div}>
            <Table className={styles.list_service_table} responsive>
                 <thead>
                           <tr>
                               <th>
                                  Service Name
                               </th>

                               <th>
                                  Sub Service
                               </th>

                               <th>
                                  Pay Cycle
                               </th>

                               <th>
                                  Starting Date
                               </th>

                               <th>
                                  Timelines
                               </th>

                               <th>
                                  Cost
                               </th>
                               <th></th>
                           </tr>
                       </thead>
                       <tbody>
           {
             formData.service_info.map((val_ser,ser_index)=>{
              return <tr key={ser_index}>
              <td>
              {val_ser.service_name}
              </td>

              <td>
              {val_ser.sub_services}
              </td>

              <td>
              {getPayCycle(val_ser.pay_cycle)}
              </td>

              <td>
              {val_ser.starting_date}
              </td>

              <td>
              {val_ser.timelines !== '' ? val_ser.timelines : '-'}
              </td>

              <td>
              {val_ser.cost}
              </td>

              <td>
              <div className={styles.service_action_main_div}>

                           {/* Delete */}
                           <div className='action_view_edit_del_div'
                                onClick={()=>delete_service_info(ser_index)}>
                             <RiDeleteBinLine/>
                          </div>

                           {/* Edit */}
                           <div className='action_view_edit_del_div'
                                onClick={()=>edit_service_info(ser_index)}>
                             <FaRegEdit/>
                          </div>

                        </div>
              </td>
              
             
          </tr>
          })
           }
                       </tbody>
               </Table>
        </div>

        <p className={styles.add_service_total}>
        Total Business Worth : ₹{get_total_cost()}
        </p>
        </>
        }
        </>
        {/* End Service Information */}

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
          <Col lg={4} md={6}>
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

          <Col lg={4} md={6}>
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
                        <option value='1'>Goa</option>
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.state}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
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
                options={service_data}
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
                          status_arr.length !== 0 &&
                          status_arr.map((val,index)=>{
                            return <option value={val.value} key={index}>{val.name}</option>
                          })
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
            Meeting of Minutes <span>*</span>
            </Form.Label>
            <Form.Control as='textarea'
                          rows={3}
                          name='meeting_of_minutes'
                          placeholder='Enter Meeting of Minutes'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.meeting_of_minutes}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.meeting_of_minutes}/>
            <Form.Control.Feedback type='invalid'>
                {errors.meeting_of_minutes}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          </Row>

        <Row>
          <Col lg={12}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Remarks <span>*</span>
            </Form.Label>
            <Form.Control as='textarea'
                          rows={5}
                          name='remarks'
                          placeholder='Enter Remarks'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.remarks}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.remarks}/>
            <Form.Control.Feedback type='invalid'>
                {errors.remarks}
            </Form.Control.Feedback>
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
         />
      }

      {
        service_modal &&
        <AddServices
        show={service_modal}
        onHide={()=>setService_modal(false)}
        formData={formData}
        setFormData={setFormData}
        service_id={service_id}
        setService_save={setService_save}
        />
      }

      {
        edit_modal &&
        <EditServices
        show={edit_modal}
        onHide={()=>setEdit_modal(false)}
        formData={formData}
        setFormData={setFormData}
        edit_id={edit_id}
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
