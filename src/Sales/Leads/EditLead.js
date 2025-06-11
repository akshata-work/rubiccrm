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



import useLeadStatus from '../../CustomHooks/useLeadStatus';
import Scrolltop from '../../CommonComponents/Scrolltop';
import Loader from '../../CommonComponents/Loader';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import { EstimatedRevenueLeads } from '../../CommonData/EstimatedRevenueLeads';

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
                    lead_status: '',
                    lead_tag: '',
                    estimated_revenue: '',
                    note: ''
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
                  service:'',
                  lead_status: '',
                  lead_tag: '',
                  estimated_revenue: '',
                  note: ''
                })
            

          //Multiselect
        const [selectedOptions, setSelectedOptions] = useState([]);

        const service_api_data = useGetServices()
        const service_data = service_api_data.length !== 0 ? service_api_data.filter((val)=>val.is_parent === 1).map((val)=>({
          ...val,
          value: val.id,
          label: val.service_name
        }))
        : []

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
  },[location,service_api_data])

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
      setFormData({
        company_name: data.company_name,
        full_name: data.full_name,
        email: data.email,
        mobile_no: data.mobile_number,
        website_url: data.website_url,
        industry: data.industry_id.toString(),
        reffered_by: data.referred_by.toString(),
        source: data.source_id.toString(),
        street: data.street,
        zip: data.zipcode,
        city: data.city,
        state: data.state,
        lead_status: data.lead_status_id.toString(),
        lead_tag: data.lead_tag,
        note: data.notes,
        // estimated_revenue: data.estimated_revenue !== '' ? `₹${data.estimated_revenue}` : '',
        estimated_revenue: data.estimated_revenue !== '' ? data.estimated_revenue : '',
        refer_name: data.referrer_name 
      })

      //Setting multiselect
      const service_arr = data.services
      const serv_final_arr = service_api_data.length !== 0 ?
      // Filter service_api_data where id matches an element in array1
      service_api_data.filter(item => service_arr.includes(item.service_code)).map((val)=>({
        value: val.id,
      label: val.service_name
      }))
      : []
      //console.log('serv_final_arr:',serv_final_arr)
      setSelectedOptions(serv_final_arr)

      setRefer_name_check(data.referred_by.toString() === '0' ? true : false)
      
      //Loading
      setLoading(true)
    }
    else
    {
      navigate('/view-leads')
    }
  }
    
    
  //Lead Status
  const lead_status = useLeadStatus()
         
  // OnChange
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
                    // else if(name === 'estimated_revenue')
                    // {
                    //   if(value === '')
                    //     {
                    //         //newData[name] = '';
                    //         newData[name] = '';
                    //         setFormData(newData)
                    //       return
                    //     }
                    //     else
                    //     {
                    //       const numericValue = e.target.value.replace(/[^0-9.]/g, "");
                    //       if ((numericValue.match(/\./g) || []).length > 1) {
                    //         e.target.value = ''
                    //         return; // Prevent the change if there's more than one dot
                    //       }
                    //       else
                    //       {
                    //         newData[name] = `₹${numericValue}`;
                    //         setFormData(newData)
                    //       }
            
                    //     }
                    // }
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
    
        //On Submit
        const navigate = useNavigate()
        const [api_msg,setApi_msg] = useState('')
        const reg_id = useSelector((state)=>state.crm_authData.reg_id)
        //Toast
        const [toast_show,setToast_show] = useState(false)
        const [color,setColor] = useState('')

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
              zipcode: formData.zip,
              services: selectedOptions.map(val=>
                val.value
              ).toString(),
              lead_status_id: parseInt(formData.lead_status),
              lead_tag: formData.lead_tag,
              notes: formData.note,
              status: 1,
              // estimated_revenue: formData.estimated_revenue.replace('₹',''),
              estimated_revenue: formData.estimated_revenue,
              referrer_name: formData.refer_name
            }
          console.log('res_body:',res_body)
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
             console.log('res_data:',res_data)
            if(res_data.status === '1')
            {
              navigate('/view-leads')
            }
            else //No changes are done
            {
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
        }
    
         //Validate
     const validate = () =>
    {
        const {
            company_name,
            full_name,
            email,
            mobile_no,
            industry,
            reffered_by,
            source,
            street,
            zip,
            city,
            state,
            lead_status,
            lead_tag,
            note,
            website_url,
        } = {...formData}

        const newErrors = {}
        
        //const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case
        const urlPattern = /^(https?:\/\/)?(www\.)?[\w\-]+\.[a-z]{2,}(\/[^\s]*)?$/i;
        const isValidUrl = urlPattern.test(website_url);
        const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
        const email_check = email.match(emailFormat);
        
        if(company_name === '') {newErrors.company_name = 'Please enter the company name'}

        if(full_name === '') {newErrors.full_name = 'Please enter the full name'}

        if(email === '') {newErrors.email = 'Please enter email'}
    
        if(email !== '' && email_check === null) {newErrors.email = 'Please enter valid email'}

        if(mobile_no === '') {newErrors.mobile_no = 'Please enter the mobile no'}

        if(mobile_no !== '' && mobile_no.length < 10) {newErrors.mobile_no = 'Please enter the valid mobile no'}

        if(industry === '') {newErrors.industry = 'Please select industry'}

        if(reffered_by === '') {newErrors.reffered_by = 'Please select referred by'}

        if(source === '') {newErrors.source = 'Please select the source'}

        if(street === '') {newErrors.street = 'Please enter the street'}

        if(zip === '') {newErrors.zip = 'Please enter the zip'}

        if(zip !== '' && zip.length < 6) {newErrors.zip = 'Please enter the valid zip'}

        if(city === '') {newErrors.city = 'Please enter the city'}

        if(state === '') {newErrors.state = 'Please select state'}

        if(lead_status === '') {newErrors.lead_status = 'Please select lead status'}

        if(lead_tag === '') {newErrors.lead_tag = 'Please select lead tag'}

        if(note === '') {newErrors.note = 'Please enter the note'}

        if(selectedOptions.length === 0) {newErrors.service = 'Please select the services'}

        if((website_url !== '') && (!isValidUrl)) {newErrors.website_url = 'Please enter valid url'}
    
        return newErrors

    }
  
      //Close
      const [close_modal,setClose_modal] = useState(false)
  
      const close_fun = () =>
      {
          // //To check if the formData is not equal to empty
          // const isFormDataFilled = Object.values(formData).every(value => value.trim() !== '');
  
          // if(isFormDataFilled || selectedOptions.length !== 0) //If form is filled
          if((clear_check) &&
           selectedOptions.length === 0)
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
          <button className={styles.add_save_btn} onClick={(e) => handleSubmit(e)}>
              Save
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
                get_industries.length !== 0 ?
                 get_industries.map((val,index)=>{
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
                          fontWeight: formData.state === "" ? "300px" : "400", }}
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
        {/* End of Address Information */}

        {/* Lead Status */}
        <>
        <p className={styles.add_form_subtitle}>
        Lead Status
        </p>
          <Row className='mb-4'>
          <Col lg={3} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Services <span>*</span>
            </Form.Label>
            <Select
                isMulti
                options={service_data}
                value={selectedOptions}
                onChange={setSelectedOptions}
                placeholder="Select options..."
                className={errors.service !== '' && selectedOptions.length === 0 ? 
                  styles.add_form_multiselect_err
                  :
                  styles.add_form_multiselect
                }
                />

          {
            errors.service !== '' && selectedOptions.length === 0 &&
            <p className='error_form_msg'>
                 {errors.service}
            </p>
          }
          </Form.Group>

          </Col>


          <Col lg={3} md={6}>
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

          <Col lg={3} md={6}>
          <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Lead Tag <span>*</span>
            </Form.Label>
            <Form.Select name='lead_tag'
                         className={styles.add_form_input}
                         value={formData.lead_tag}
                         style={{ color: formData.lead_tag === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.lead_tag === "" ? "13px" : "16px",
                          fontWeight: formData.lead_tag === "" ? "300px" : "400", }}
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

          <Col lg={3} md={6}>
           <Form.Group className={styles.add_form_grp}>
                      <Form.Label className={styles.add_form_label}>
                      Estimated Revenue
                      </Form.Label>
                      <Form.Select name='estimated_revenue'
                                   className={styles.add_form_input}
                                   value={formData.estimated_revenue}
                                   style={{ color: formData.estimated_revenue === "" ? "#CBCBCB" : "#000000",
                                    fontSize: formData.estimated_revenue === "" ? "13px" : "16px",
                                    fontWeight: formData.estimated_revenue === "" ? "300px" : "400", }}
                                    onChange={(e)=> handleChange(e)}>
                                  <option value='' disabled>Select</option>
                        {
                          estimated_arr.length !== 0 ?
                           estimated_arr.map((val,index)=>{
                              return <option value={val.value} key={index}>{val.name}</option>
                           })
                           :
                           <option value='' disabled>0 Data</option>
                        }
                      </Form.Select>
                    </Form.Group>
          {/* <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Estimated Revenue
            </Form.Label>
            <Form.Control type='text'
                          name='estimated_revenue'
                          placeholder='Enter Estimated Revenue'
                          className={styles.add_form_input}
                          value={formData.estimated_revenue}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.estimated_revenue}/>
            <Form.Control.Feedback type='invalid'>
                {errors.estimated_revenue}
            </Form.Control.Feedback>
          </Form.Group> */}
          </Col>

        </Row>
        </>
        {/* End of Lead Status*/}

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
      path= "/view-leads"/>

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
