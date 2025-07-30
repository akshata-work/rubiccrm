import React, { useEffect, useState } from 'react'

//Css
import styles from '../../SuperAdmin/styles/Leads/AddLead.module.css'
import { Col, Form, Row } from 'react-bootstrap'
import Select from 'react-select';
import { useLocation, useNavigate } from 'react-router-dom';
import CloseModal from '../../CommonModal/CloseModal';
import { useSelector } from 'react-redux';
import { GetLeadsAPIData } from './GetLeadsAPIData';
import useGetServices from '../../CustomHooks/useGetServices';
import useGetIndustries from '../../CustomHooks/useGetIndustries';
import useGetSources from '../../CustomHooks/useGetSources';
import { AddLeadTag } from '../../CommonData/AddLeadTag';
import MessageToast from '../../SuperAdmin/CommonComponent/MessageToast';
import button_loader from '../../assets/button_loader.gif'


import useLeadStatus from '../../CustomHooks/useLeadStatus';
import Scrolltop from '../../CommonComponents/Scrolltop';
import Loader from '../../CommonComponents/Loader';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import { EstimatedRevenueLeads } from '../../CommonData/EstimatedRevenueLeads';
import { StateList } from '../../CommonData/StateList';
import { CountryList } from '../../CommonData/CountryList';

function EditLead() {
            
                //FormData
                const [formData,setFormData] = useState({
                    company_name: '',
        full_name: '',
        email: '',
        mobile_no: '',
        website_url: '',
        industry: '',
        reffered_by: '',
        refer_name: '',
        source: '',
        street: '',
        zip: '',
        city: '',
        state: '',
        country: '1',//By defaulte India slected
        lead_status: '',
        lead_tag: '',
        one_time_revenue: '',
        monthly_revenue: '',
        annual_revenue: '',
        note: '',
        expected_closure_date: '',
        services: [
          {
            parent_service: '',
            sub_service: '',
            sub_service_arr:[]
          }
        ],
                })
            
                const [errors,setErrors] = useState({
                 company_name: '',
      full_name: '',
      email: '',
      mobile_no: '',
      website_url: '',
      industry: '',
      reffered_by: '',
      source: '',
      street: '',
      zip: '',
      city: '',
      state: '',
      country: '',
      lead_status: '',
      lead_tag: '',
      one_time_revenue: '',
      monthly_revenue: '',
      annual_revenue: '',
      note: '',
      expected_closure_date: '',
      services: [
      {
        parent_service: '',
        sub_service: ''
      }
      ]
                })
            

         

  //Lead id
  const location = useLocation()
  const [lead_id,setLead_id] = useState('')
  useEffect(()=>{
    if(location.state !== null)
    {
      const {edit_id} = location.state;
      if(edit_id !== '')
      {
        get_lead_detail(edit_id)
        setLead_id(edit_id)
      }
      else
      {
         navigate('/view-leads')
      }
    }
  },[location])

  //Token
  const auth_token = useSelector((state) => state.crm_authData.token)
  const [loading,setLoading] = useState(false)
  const get_lead_detail = async(id) =>
  {
    const res_data = await GetLeadsAPIData(id,auth_token)
    if(res_data.status === '1')
    {
      const data = res_data.data.lead
      //console.log('edit_detail:',data)

      //Storing service array. since i need to getSubService which is await.So need to do Promise.all in order to make await work
      let services_arr = [];

      if (data.services && data.services.length !== 0) {
      services_arr = await Promise.all(
       data.services.map(async (val) => ({
        parent_service: val.service_id ? val.service_id : '',
        sub_service: val.sub_service_id ? val.sub_service_id : '',
        sub_service_arr:val.service_id ? await getSubService(val.service_id) : []
      }))
     );
     } 
     else {
      services_arr = [{
       parent_service: '',
       sub_service: '',
       sub_service_arr:[]
     }];
    }
      setFormData({
        company_name: data.company_name ? data.company_name :'',
        full_name: data.full_name ? data.full_name : '',
        email: data.email ? data.email : '',
        mobile_no: data.mobile_number ? data.mobile_number :'',
        website_url: data.website_url ? data.website_url : '',
        industry: data.industry_id ? data.industry_id.toString() :'',
        reffered_by: data.referred_by ? data.referred_by.toString() : '',
        source: data.source_id ? data.source_id.toString() : '',
        street: data.street ? data.street : '',
        zip: data.zipcode ? data.zipcode : '',
        city: data.city ? data.city : '',
        state: data.state  ? getState(data.state,data.country) : '',
        country: data.country ? data.country : '1',
        lead_status: data.lead_status_id ? data.lead_status_id.toString() : '',
        lead_tag: data.lead_tag ? data.lead_tag : '',
        note: data.notes ? data.notes : '',
        expected_closure_date: data.estimated_closure_date ? data.estimated_closure_date : '',
        one_time_revenue: data.estimated_revenue  ? `₹${data.estimated_revenue}` : '', //Later when chages are done from api it will come as one_time_revenue
        monthly_revenue: data.estimated_revenue_monthly  ? `₹${data.estimated_revenue_monthly}` : '', //Later when chages are done from api it will come as monthly_revenue
        annual_revenue: data.estimated_revenue_annually ? `₹${data.estimated_revenue_annually}` : '', //Later when chages are done from api it will come as annual_revenue
        refer_name: data.referrer_name ? data.referrer_name : '',
        services: services_arr,
      })

      setRefer_name_check(data.referred_by.toString() === '0' ? true : false)

      //Errors uncomment once data is coming from api
       setErrors({
        ...errors,
        services: (data.services && data.services.length !== 0) ?
              data.services.map((val)=>({
                parent_service: '',
                sub_service: ''
              })) : [{
                parent_service: '',
               sub_service: ''
              }]
      })
      
      //Loading
      setLoading(true)
    }
    else
    {
      navigate('/view-leads')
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
    
    
  //Lead Status
  const lead_status = useLeadStatus()
         
  // OnChange
  const state_arr_list = StateList
  const [refer_name_check,setRefer_name_check] = useState(false)
  const [clear_check,setClear_check] = useState(true)
  const handleChange = (e) =>
  {
                  setApi_msg('')
                  const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
                   const {name,value} = e.target
                   setClear_check(value !== '' ? false : true)
                   const newData = {...formData}
                   if(name !== 'website_url')
                   {
                    if(urlPattern.test(value))
                    {
                      newData[name] = '';
                    setFormData(newData)
                    }
                    else
                    {
                   if((name === 'mobile_no') || (name === 'zip'))
                    {
                        const val = e.target.value.replace(/[^0-9]/g,'')
                        newData[name] = val;
                        setFormData(newData)
                    }
                    else if(name === 'reffered_by')
                    {
                        if(value === '0')
                        {
                          setRefer_name_check(true)
                          newData[name] = value;
                          setFormData(newData)
                        }
                        else
                        {
                          setRefer_name_check(false)
                          newData[name] = value;
                          setFormData({
                            ...formData,
                            [name]: value,
                            refer_name: ''
                          })
                        }
            
                    }
                    else if((name === 'one_time_revenue') || (name === 'monthly_revenue') || (name === 'annual_revenue'))
                    {
                      if(value === '')
                        {
                            //newData[name] = '';
                            newData[name] = '';
                            setFormData(newData)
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
                            newData[name] = `₹${numericValue}`;
                            setFormData(newData)
                          }
            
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
      newData[name] = value;
      setFormData(newData) 
    }
                    else
                    {
                        newData[name] = value;
                        setFormData(newData) 
                    }
                  }
                  }
                  else
                  {
                    newData[name] = value;
                    setFormData(newData) 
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
                // End of OnChange
    // MultiForms
     //Service
            const service_arr_data = useGetServices()
            const [service_arr,setService_arr] = useState([])
            useEffect(()=>{
                  if(service_arr_data.length !== 0)
                  {
                    const filter_data = service_arr_data.filter((val)=>val.is_parent === 1) //Gives parent services
                   // console.log('filter_data:',filter_data)
                    setService_arr(filter_data)
                  }
                },[service_arr_data])
     //Add_forms
     const getSubService = async(id) =>
      {
        try
        {
          const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/getSubServices/${id}`,{
          method: 'GET',
          headers: {
              'x-secret-key': process.env.REACT_APP_SECRET_KEY
          }
        })
                    
        const res_data = await response.json()
        //console.log('edit_sub_service:',res_data)
        if(res_data.status === '1')
        {
          return res_data.data
        }
        else
        {
          return []
        }
        }
        catch(error)
        {
           console.error('Application errors:',error)
        }
      }

    const handleChange_multiForms = async(e,index_id) =>
    {
       const {name,value} = e.target
       setClear_check(value !== '' ? false : true)
       
       if(name === 'parent_service')
       {
            //Creating the sub service arr
            const sub_ser_data = await getSubService(value)
          setFormData((prevData)=>({
            ...prevData,
            services: prevData.services.map((form_val,index)=>
                index_id === index ? 
                {...form_val,
                  parent_service: value,
                  sub_service: '', //Since on change of the service the sub service shouldn't show first value selected
                  sub_service_arr: sub_ser_data,} 
                : form_val
            )
            }))
       }
       else
       {
        
        setFormData((prevData)=>({
            ...prevData,
            services: prevData.services.map((form_val,index)=>
                index_id === index ? {...form_val,[name]: value} : form_val
            )
            }))
       }
         //Clearing the errors
         if (errors.services && errors.services[index_id]?.[name]) {
            setErrors((prevData) => ({
                ...prevData,
                services: prevData.services.map((form_val, index) =>
                    index_id === index ? { ...form_val, [name]: '' } : form_val
                )
            }));
        }
       
      
    }
    
    //Add Forms
   const add_form_fun = () =>
   {
       setFormData((prevData)=>({
        ...prevData,
        services: [
            ...prevData.services,
            {
              parent_service: '',
              sub_service: '',
              sub_service_arr: [],
            }
        ]
       }))

       //Because error need to be set for the index also
       setErrors((prevErrors) => ({
        ...prevErrors,
        services: [
            ...prevErrors.services,
            {
              parent_service: '',
              sub_service: ''
            }
        ]
    }));
    
   }

   //Cancel Form
   const cancel_form_fun = (id) =>
   {
      if(formData.services.length !== 1)
      {
        setFormData((prevData)=>({
          ...prevData,
          services: prevData.services.filter((val,index)=>index!==id)
        }))

        setErrors((prevData)=>({
          ...prevData,
          services: prevData.services.filter((val,index)=>index!==id)
        }))

      }
    
   }
    // End of Cancel Forms
    // End of Multiform

        //On Submit
        const navigate = useNavigate()
        const [api_msg,setApi_msg] = useState('')
        const reg_id = useSelector((state)=>state.crm_authData.reg_id)
        //Toast
        const [toast_show,setToast_show] = useState(false)
        const [color,setColor] = useState('')
        const [save_check,setSave_check] = useState(false)

        const handleSubmit = async (e) =>
        {
           e.preventDefault()
           setSave_check(true)
           if(validate())
            {
            const res_body = {
              reg_id: parseInt(reg_id),
              company_name: formData.company_name,
              full_name: formData.full_name,
              mobile_number: formData.mobile_no,
              email: formData.email,
              website_url: formData.website_url,
              industry_id: parseInt(formData.industry),
              referred_by: formData.reffered_by,
              source_id: parseInt(formData.source),
              street: formData.street,
              city: formData.city,
              state: formData.state,
              country: formData.country,
              zipcode: formData.zip,
              services: formData.services.map((val)=>({
                service_id: val.parent_service,
                sub_service_id: val.sub_service
              })), 
              lead_status_id: parseInt(formData.lead_status),
              lead_tag: formData.lead_tag,
              notes: formData.note,
              status: 1,
              estimated_revenue: formData.one_time_revenue.replace('₹',''),
              estimated_revenue_monthly: formData.monthly_revenue.replace('₹',''),
              estimated_revenue_annually: formData.annual_revenue.replace('₹',''),
              referrer_name: formData.refer_name,
               estimated_closure_date: formData.expected_closure_date,
            }
          //console.log('res_body:',res_body)
            //API
            try{
             const response = await fetch(`${process.env.REACT_APP_BASE_URL}leads/${parseInt(lead_id)}`,{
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
              setSave_check(false)
              navigate('/view-leads')
            }
            else //No changes are done
            {
              setSave_check(false)
              setToast_show(true);
              setApi_msg(res_data.message)
              setColor('red')
            }
            }
            catch(error)
            {
              console.error('API error:',error)
            }
            }
            else
            {
              setSave_check(false)
            }
           
        }
    
         //Validate
     const validate = () =>
    {
        //const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
        const urlPattern = /^(https?:\/\/)?(www\.)?[\w\-]+\.[a-z]{2,}(\/[^\s]*)?$/i;
        const isValidUrl = urlPattern.test(formData.website_url);
        const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;

        const newErrors = {
            company_name: formData.company_name ? '' : 'Company name is required',
            full_name: formData.full_name ? '' : 'Full name is required',
            email: formData.email === '' ? 'Email is required' : 
                   formData.email !== '' && formData.email.match(emailFormat) === null ? 'Valid Email is required' : '',
            mobile_no: formData.mobile_no === '' ? 'Mobile number is required' : 
                      formData.mobile_no !== '' && formData.mobile_no.length < 10 ? 'Valid mobile number is required' : '',
            industry: formData.industry ? '' : 'Industry is required',
            reffered_by: formData.reffered_by ? '' : 'Reffered by required',
            source: formData.source ?  '' : 'Source is required',
            street: formData.street ? '' : 'Street is required',
            zip: formData.zip === '' ? 'Zip Code is required' : 
                 formData.zip !== '' && formData.zip.length < 6 ? 'Valid Zip Code is required' : '',
            city: formData.city ? '' : 'City is required',
            state: formData.state ? '' : 'State is required',
            country: formData.country ? '' : 'Country is required',
            lead_status: formData.lead_status ? '' : 'Lead status is required',
            lead_tag: formData.lead_tag ? '' : 'Lead Tag are required',
            note: formData.note ? '' : 'Note are required',
            website_url: ((formData.website_url !== '') &&  (!isValidUrl)) ?
                          'Valid website url is needed' : '',
            services: formData.services.map((info) => ({
                parent_service: info.parent_service ? '' : 'Parent Service is required',
                sub_service: info.sub_service ? '' : 'Sub Service is required',
            })),
            one_time_revenue: formData.one_time_revenue !== '' && 
                               (formData.one_time_revenue === '.' || 
                               formData.one_time_revenue === '₹.' || 
                               formData.one_time_revenue === '₹')
                          ? 'One Time revenue is required' : '',
            monthly_revenue: formData.monthly_revenue !== '' && 
                               (formData.monthly_revenue === '.' || 
                               formData.monthly_revenue === '₹.' || 
                               formData.monthly_revenue === '₹')
                          ? 'Monthly revenue is required' : '',
            annual_revenue: formData.annual_revenue !== '' && 
                               (formData.annual_revenue === '.' || 
                               formData.annual_revenue === '₹.' || 
                               formData.annual_revenue === '₹')
                          ? 'Annual revenue is required' : '',
        };
        

        setErrors(newErrors);
    
        // Check if there are no errors
        return Object.values(newErrors).every( //every returns true if the conditon are met condition is value === ''
            (value) =>
                value === '' || // For single fields it checks that there is no error meaning the value is ''
                (Array.isArray(value) && value.every((item) => //isArray checks that the value is Array and
                    Object.values(item).every((val) => val === '')
                )) // For arrays like coordination_info and service_info
        );

    }
  
      //Close
      const [close_modal,setClose_modal] = useState(false)
  
      const close_fun = () =>
      {
          // //To check if the formData is not equal to empty
          // const isFormDataFilled = Object.values(formData).every(value => value.trim() !== '');
  
          // if(isFormDataFilled || selectedOptions.length !== 0) //If form is filled
          if((clear_check))
          {
              //setClose_modal(true)
            navigate('/view-leads')
          }
          else
          {
              //navigate('/view-leads')
            setClose_modal(true)
          }
      }
  
  
        //Get Industries
        const get_industries = useGetIndustries()
        //console.log('get_industries:',get_industries)
  
        //Get Source
        const get_source = useGetSources()
        //console.log('get_source:',get_source)
  
        //Get Lead Tag
        const get_lead_tag = AddLeadTag

        //List of users
                      const [user,setUser] = useState([])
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
                                      setUser(res_data.data)
                                    }
                                    else 
                                    {
                                      setUser([])
                                    }
                                  }
                                  catch(error)
                                  {
                                     console.error('API error:',error)
                                  }
                      }

     const estimated_arr = EstimatedRevenueLeads
  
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
      Edit Lead
      </p>

      <div className='d-flex gap-2'>
          {/* Cancel */}
          <button className={styles.add_cancel_save_new_btn}
                  onClick={() => close_fun()}>
              Cancel
          </button>

          {/* Save */}
           <button className={styles.add_save_btn} 
                    style={{pointerEvents : save_check ? 'none' : 'auto'}}
                    onClick={(e) => handleSubmit(e)}>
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
        {/* Lead info */}
        <>
        <p className={styles.add_form_subtitle}>
        Lead Information
        </p>
        <Row className='mb-4'>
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
            Full Name <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='full_name'
                          placeholder='Enter Full Name'
                          className={styles.add_form_input}
                          value={formData.full_name}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.full_name}/>
            <Form.Control.Feedback type='invalid'>
                {errors.full_name}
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
            Industry <span>*</span>
            </Form.Label>
            <Form.Select name='industry'
                         className={styles.add_form_input}
                         value={formData.industry}
                         style={{ color: formData.industry === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.industry === "" ? "13px" : "16px",
                          fontWeight: formData.industry === "" ? "300px" : "400",  }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.industry}>
                        <option value='' disabled>Select</option>
              {
                ((get_industries.length !== 0)&&
              (get_industries.filter((val)=>val.status ? val.status !== 0 : val).length !== 0)) ?
                 get_industries.filter((val)=>val.status ? val.status !== 0 : val).map((val,index)=>{
                    return <option value={val.id} key={index}>{val.industry_name}</option>
                 })
                 :
                 <option value='' disabled>0 Data</option>
              }
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.industry}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Referred By <span>*</span>
            </Form.Label>
            <Form.Select name='reffered_by'
                         className={styles.add_form_input}
                         value={formData.reffered_by}
                         style={{ color: formData.reffered_by === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.reffered_by === "" ? "13px" : "16px",
                          fontWeight: formData.reffered_by === "" ? "300px" : "400",  }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.reffered_by}>
                        <option value='' disabled>Select</option>
                         {
                      user.length !== 0 ?
                      user.map((val,index)=>{
                        return <option value={val.id} key={index}>{val.first_name} {val.last_name}</option>
                      })
                      :
                      <option value='' disabled>0 Data</option>
                     }
                        <option value='0'>Other</option>
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.reffered_by}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          {
            refer_name_check &&
            <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Referrer Name
            </Form.Label>
            <Form.Control type='text'
                          name='refer_name'
                          placeholder='Enter Refer Name'
                          className={styles.add_form_input}
                          value={formData.refer_name}
                          onChange={(e)=> handleChange(e)}/>
          </Form.Group>
          </Col>
          }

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
                          fontWeight: formData.source === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.source}>
                        <option value='' disabled>Select</option>
                        {
                          get_source.length !== 0 ?
                          get_source.map((val,index)=>{
                            return  <option value={val.id} key={index}>{val.source_name}</option>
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

        </Row>
        </>
        {/* End Lead info */}

         {/* Address Information */}
         <>
        <p className={styles.add_form_subtitle}>
        Address Information
        </p>
        <Row>
          <Col lg={12}>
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
          
          <Row className='mb-4'>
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
                                                  fontWeight: formData.state === "" ? "300px" : "400", }}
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
        {/* End of Address Information */}

       {/* Lead Services */}
                 <>
                <p className={styles.add_form_subtitle}>
                Lead Services
                </p>
                {
                    formData.services.map((val,ser_index)=>{
                        return <Row key={ser_index}>
                            <Col md={11}>
                        <Row className='mb-3'>
                          <Col md={6}>
                          <Form.Group className={styles.add_form_grp}>
                            <Form.Label className={styles.add_form_label}>
                           Parent Service <span>*</span>
                            </Form.Label>
                            <Form.Select name='parent_service'
                                         className={styles.add_form_input}
                                         value={val.parent_service}
                                         style={{ color: val.parent_service === "" ? "#CBCBCB" : "#000000",
                                          fontSize: val.parent_service === "" ? "13px" : "16px",
                                          fontWeight: val.parent_service === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                          onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                           isInvalid={!!errors.services[ser_index].parent_service}>
                                        <option value='' disabled>Select</option>
                                        {
                                          ((service_arr.length !== 0) &&
                                        (service_arr.filter((val)=>val.status !== 0).length !== 0)) ?
                                            service_arr.filter((val)=>val.status !== 0).map((val,index)=>{
                                                return <option value={val.id} key={index}>{val.service_name}</option>
                                            })
                                            :
                                            <option value='' disabled>0 Data</option>
                                        }
                            </Form.Select>
                            <Form.Control.Feedback type='invalid'>
                                {errors.services[ser_index].parent_service}
                            </Form.Control.Feedback>
                          </Form.Group>
                          </Col>
                          <Col md={6}>
                          <Form.Group className={styles.add_form_grp}>
                            <Form.Label className={styles.add_form_label}>
                           Sub Service <span>*</span>
                            </Form.Label>
                            <Form.Select name='sub_service'
                                         className={styles.add_form_input}
                                         value={val.sub_service}
                                         style={{ color: val.sub_service === "" ? "#CBCBCB" : "#000000",
                                          fontSize: val.sub_service === "" ? "13px" : "16px",
                                          fontWeight: val.sub_service === "" ? "300px" : "400",  }} // Apply red color if placeholder is selected
                                          onChange={(e)=> handleChange_multiForms(e,ser_index)}
                                           isInvalid={!!errors.services[ser_index].sub_service}>
                                        <option value='' disabled>Select</option>
                                        {
                                         formData.services[ser_index].sub_service_arr.length !== 0 ?
                                            formData.services[ser_index].sub_service_arr.map((val,index)=>{
                                                return <option value={val.id} key={index}>{val.service_name}</option>
                                            })
                                            :
                                            <option value='' disabled>0 Data</option>
                                        }
                            </Form.Select>
                            <Form.Control.Feedback type='invalid'>
                                {errors.services[ser_index].sub_service}
                            </Form.Control.Feedback>
                          </Form.Group>
                          </Col>
                        </Row>
                            </Col>
                
                            <Col md={1} className='d-flex align-items-center'>
                            <div className={styles.add_cancel_btn_main_div}>
                            <button className={styles.cross_btn} onClick={()=>cancel_form_fun(ser_index)}>
                                X
                            </button>
                            <div className={styles.add_cancel_btn_text_div}>
                              Remove
                            </div>
                            </div>
                            </Col>
                        </Row>
                    })
                }
               
               <div className={styles.add_multiform_btn_main_div}>
                <button className={`${styles.cross_btn} w-auto mb-4 mt-0`}
                        onClick={()=>add_form_fun()}>
                    + Add
                </button>
                </div>
                </>
                {/* End Coordination Point */}

        
          <Row className='mb-4'>
          
          <Col md={4}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Lead Status <span>*</span>
            </Form.Label>
            <Form.Select name='lead_status'
                         className={styles.add_form_input}
                         value={formData.lead_status}
                         style={{ color: formData.lead_status === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.lead_status === "" ? "13px" : "16px",
                          fontWeight: formData.lead_status === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.lead_status}>
                        <option value='' disabled>Select</option>
              {
                lead_status.length !== 0 ?
                 lead_status.map((val,index)=>{
                    return <option value={val.id} key={index}>{val.status_name}</option>
                 })
                 :
                 <option value='' disabled>0 Data</option>
              }
            </Form.Select>

            <Form.Control.Feedback type='invalid'>
                {errors.lead_status}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col md={4}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Lead Tag <span>*</span>
            </Form.Label>
            <Form.Select name='lead_tag'
                         className={styles.add_form_input}
                         value={formData.lead_tag}
                         style={{ color: formData.lead_tag === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.lead_tag === "" ? "13px" : "16px",
                          fontWeight: formData.lead_tag === "" ? "300px" : "400",  }}
                         onChange={(e)=> handleChange(e)}
                         isInvalid={!!errors.lead_tag}>
                        <option value='' disabled>Select</option>
                        {
                          get_lead_tag.length !== 0 ?
                          get_lead_tag.map((val,index)=>{
                            return  <option value={val.value} key={index}>{val.name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                       
            </Form.Select>
           <Form.Control.Feedback type='invalid'>
               {errors.lead_tag}
           </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col md={4}>
          <Form.Group className={styles.add_form_grp}>
                              <Form.Label className={styles.add_form_label}>
                              Expected Closure Date
                              </Form.Label>
                              <Form.Control type='date'
                                            min={new Date().toISOString().split("T")[0]}
                                            name='expected_closure_date'
                                            className={styles.add_form_input}
                                            value={formData.expected_closure_date}
                                            style={{ color: formData.expected_closure_date === "" ? "#CBCBCB" : "#000000",
                                              fontSize: formData.expected_closure_date === "" ? "13px" : "16px",
                                              fontWeight: formData.expected_closure_date === "" ? "300px" : "400", }}
                                            onChange={(e)=> handleChange(e)}/>
                            </Form.Group>
          </Col>
        </Row>

        <Row className='mb-4'>
          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            One-time Revenue
            </Form.Label>
            <Form.Control type='text'
                          name='one_time_revenue'
                          placeholder='Enter One-time Revenue'
                          className={styles.add_form_input}
                          value={formData.one_time_revenue}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.one_time_revenue}/>
            <Form.Control.Feedback type='invalid'>
                {errors.one_time_revenue}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Monthly Revenue
            </Form.Label>
            <Form.Control type='text'
                          name='monthly_revenue'
                          placeholder='Enter Monthly Revenue'
                          className={styles.add_form_input}
                          value={formData.monthly_revenue}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.monthly_revenue}/>
            <Form.Control.Feedback type='invalid'>
                {errors.monthly_revenue}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

           <Col lg={4} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Annual Revenue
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
        </Row>

        {/* Description Information */}
        <>
        <p className={styles.add_form_subtitle}>
        Description Information
        </p>
        <Row>
          <Col lg={12}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Note <span>*</span>
            </Form.Label>
            <Form.Control as='textarea'
                          rows={3}
                          name='note'
                          placeholder='Enter note'
                          className={`${styles.add_form_input} h-auto`}
                          value={formData.note}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.note}/>
            <Form.Control.Feedback type='invalid'>
                {errors.note}
            </Form.Control.Feedback>
          </Form.Group>
          </Col>

          </Row>
          
        </>
        {/* End of Description Information */}
        </div>
        {/* End of Form */}

        {/* Footer Icon */}
        <Scrolltop/>
        {/* End of Footer Icon */}
    </div>
    
    {/* {console.log('selectedServives:',selectedOptions)} */}
    {/* {console.log('formData:',formData)} */}

    {/* Modal */}
    <CloseModal
      show={close_modal}
      onHide={() => setClose_modal(false)}
      path= "/view-leads"
      name='edit'
      />

      {/* Toast */}
      <MessageToast
      show={toast_show}
      setShow={setToast_show}
      api_msg={api_msg}
      color={color}/>
      </>
      :
      <Loader/>
    }

  </>
  )
}

export default EditLead
