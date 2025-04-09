import React, { useState } from 'react'

//Css
import styles from '../styles/CRM/AddClient.module.css'
import { Col, Form, Row } from 'react-bootstrap'
import { AddCRMDesignation } from '../../CommonData/AddCRMDesignation'
import { useNavigate } from 'react-router-dom'
import CloseModal from '../../CommonModal/CloseModal'
import Select from 'react-select';
import useGetIndustries from '../../CustomHooks/useGetIndustries'
import useGetSources from '../../CustomHooks/useGetSources'
import useGetServices from '../../CustomHooks/useGetServices'
import { AddPayScale } from '../../CommonData/AddPayScale'
import { useSelector } from 'react-redux'
import { AddStatusCRM } from '../../CommonData/AddStatusCRM'

function AddClient() {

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
        coordination_info:[
            {
                full_name: '',
                email: '',
                phone: '',
                dob: '',
                designation: '',
            }
        ],
        service_info:[
            {
                service_name: '',
                pay_cycle: '',
                starting_date: '',
                timelines: '',
                cost: '',
                // //New feilds
                // package: '',
                // sub_services: ''
            }
        ],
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
        coordination_info:[
            {
                full_name: '',
                email: '',
                phone: '',
                dob: '',
                designation: '',
            }
        ],
        service_info:[
            {
                service_name: '',
                pay_cycle: '',
                starting_date: '',
                timelines: '',
                cost: '',
                // //New feilds
                // package: '',
                // sub_services: ''
            }
        ],
        street: '',
        zip: '',
        city: '',
        state: '',
        assigned_to: '',
        status: '',
        meeting_of_minutes: '',
        remarks: '',
    })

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

    //Add_forms
    const handleChange_multiForms = (e,form_name,id) =>
    {
       const {name,value} = e.target
       const urlPattern = /https?:\/\/[^\s]+/gi;  // 'i' flag added for case

       if(form_name === 'coordination')
       {

       if(urlPattern.test(value))
        {
          setFormData((prevData)=>({
            ...prevData,
            coordination_info: prevData.coordination_info.map((form_val,index)=>
                id === index ? {...form_val,[name]: ''} : form_val
            )
          }))
        }
        else
        {
        if(name === 'phone')
         {
          const val = e.target.value.replace(/[^0-9]/g,'')
          setFormData((prevData)=>({
            ...prevData,
            coordination_info: prevData.coordination_info.map((form_val,index)=>
                id === index ? {...form_val,[name]: val} : form_val
            )
          }))
          }
         else
         {
           setFormData((prevData)=>({
            ...prevData,
            coordination_info: prevData.coordination_info.map((form_val,index)=>
                id === index ? {...form_val,[name]: value} : form_val
            )
            }))
         }
        }
         //Clearing the errors
         if (errors.coordination_info && errors.coordination_info[id]?.[name]) {
            setErrors((prevData) => ({
                ...prevData,
                coordination_info: prevData.coordination_info.map((form_val, index) =>
                    id === index ? { ...form_val, [name]: '' } : form_val
                )
            }));
        }
       }
       else if(form_name === 'serviceInfo')
       {
        if(urlPattern.test(value))
        {
          setFormData((prevData)=>({
            ...prevData,
            service_info: prevData.service_info.map((form_val,index)=>
                id === index ? {...form_val,[name]: ''} : form_val
            )
            }))
        }
        else
        {
        if(name === 'cost')
            {
                if(value === '')
                    {
                        setFormData((prevData)=>({
                            ...prevData,
                            service_info: prevData.service_info.map((form_val,index)=>
                                id === index ? {...form_val,[name]: ''} : form_val
                            )
                            }))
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
                        setFormData((prevData)=>({
                            ...prevData,
                            service_info: prevData.service_info.map((form_val,index)=>
                                id === index ? {...form_val,[name]: `₹${numericValue}`} : form_val
                            )
                            }))
                      }
        
                    }
            }
            else
            {
              setFormData((prevData)=>({
               ...prevData,
               service_info: prevData.service_info.map((form_val,index)=>
                   id === index ? {...form_val,[name]: value} : form_val
               )
               }))
            }
          }

             //Clearing the errors
         if (errors.service_info && errors.service_info[id]?.[name]) {
            setErrors((prevData) => ({
                ...prevData,
                service_info: prevData.service_info.map((form_val, index) =>
                    id === index ? { ...form_val, [name]: '' } : form_val
                )
            }));
        }
       }
    }
    
    //Add Forms
   const add_form_fun = (form_name) =>
   {
    if(form_name === 'coordination')
    {
       setFormData((prevData)=>({
        ...prevData,
        coordination_info: [
            ...prevData.coordination_info,
            {
                full_name: '',
                email: '',
                phone: '',
                dob: '',
                designation: '',
            }
        ]
       }))

       //Because error need to be set for the index also
       setErrors((prevErrors) => ({
        ...prevErrors,
        coordination_info: [
            ...prevErrors.coordination_info,
            {
                full_name: '',
                email: '',
                phone: '',
                dob: '',
                designation: '',
            }
        ]
    }));
    }
    else if(form_name === 'serviceInfo')
    {
        setFormData((prevData)=>({
            ...prevData,
            service_info: [
                ...prevData.service_info,
                {
                    service_name: '',
                    pay_cycle: '',
                    starting_date: '',
                    cost: '',
                }
            ]
           }))

        //Because error need to be set for the index also
       setErrors((prevErrors) => ({
        ...prevErrors,
        service_info: [
            ...prevErrors.service_info,
            {
                service_name: '',
                pay_cycle: '',
                starting_date: '',
                cost: '',
            }
        ]
    }));
    }
   }

   //Cancel Form
   const cancel_form_fun = (form_name,id) =>
   {
    if(form_name === 'coordination')
    {
      if(formData.coordination_info.length !== 1)
      {
        setFormData((prevData)=>({
          ...prevData,
          coordination_info: prevData.coordination_info.filter((val,index)=>index!==id)
        }))

      }
    }
    else if(form_name === 'serviceInfo')
    {
      if(formData.service_info.length !== 1)
        {
        setFormData((prevData)=>({
            ...prevData,
            service_info: prevData.service_info.filter((val,index)=>index!==id)
          }))
        }
    }
   }
    // End of Add Forms
  

    //Submitt
    //Acess reg_id
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    const navigate = useNavigate()
    const save_fun = () =>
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
              contact_persons: formData.coordination_info,
              services: formData.service_info.map((val)=>({
                ...val,
                cost: val.cost.replace('₹','')
              })),
              status: formData.status
          }
          console.log('res_body:',res_body)
                //navigate('/view-clients')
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
            coordination_info: formData.coordination_info.map((info) => ({
                full_name: info.full_name ? '' : 'Full name is required',
                email: info.email === '' ? 'Email is required' : 
                       info.email !== '' && info.email.match(emailFormat) === null ? 'Valid Email is required' : '',
                phone: info.phone === '' ? 'Phone is required' : info.phone !== '' && info.phone.length < 10 ? 'Valid Phone is required' : '',
                dob: info.dob ? '' : 'Date of birth is required',
                designation: info.designation ? '' : 'Designation is required',
            })),
            service_info: formData.service_info.map((service) => ({
                service_name: service.service_name ? '' : 'Service is required',
                pay_cycle: service.pay_cycle ? '' : 'Pay cycle is required',
                starting_date: service.starting_date ? '' : 'Starting date is required',
                cost: service.cost === '' || service.cost === '.' || service.cost === '₹.' || service.cost === '₹'
                      ? 'Cost is required' : '',
            })),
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
        //To check if the formData is not equal to empty
        const isFormDataFilled = Object.values(formData).every( //every returns tru if the conditon are met condition is value === ''
            (value) =>
                value !== '' || // For single fields it checks that there is no error meaning the value is ''
                (Array.isArray(value) && value.every((item) => //isArray checks that the value is Array and
                    Object.values(item).every((val) => val !== '')
                )) // For arrays like coordination_info and service_info
        );

        if(isFormDataFilled)
        {
           setClose_modal(true)
        }
        else
        {
            navigate('/view-clients')
        }
     }
 
     //Industry
     const industry_arr = useGetIndustries()

     //Source
     const source_arr = useGetSources()

     //Status
     const status_arr = AddStatusCRM

     //Get services
     const service_arr = useGetServices()

     //Get PayScale
     const pay_cycle_arr = AddPayScale
  return (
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
                         style={{ color: formData.industry_type === "" ? "#CBCBCB" : "#000000" }} // Apply red color if placeholder is selected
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
                         style={{ color: formData.source === "" ? "#CBCBCB" : "#000000" }} // Apply red color if placeholder is selected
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

         {/* Coordination Point */}
         <>
        <p className={styles.add_form_subtitle}>
        Coordination Point
        </p>
        {
            formData.coordination_info.map((val,index)=>{
                return <Row key={index}>
                    <Col md={11}>
                <Row className='mb-3'>
                  <Col lg={2} md={6} className={styles.coordinate_service_col}>
                  <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Full Name <span>*</span>
                    </Form.Label>
                    <Form.Control type='text'
                                  name='full_name'
                                  placeholder='Enter Full Name'
                                  className={styles.add_form_input}
                                  value={val.full_name}
                                  onChange={(e)=> handleChange_multiForms(e,'coordination',index)}
                                   isInvalid={!!errors.coordination_info[index].full_name}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.coordination_info[index].full_name}
                    </Form.Control.Feedback>
                  </Form.Group>
                  </Col>
        
                  <Col lg={2} md={6} className={styles.coordinate_service_col}>
                  <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Email <span>*</span>
                    </Form.Label>
                    <Form.Control type='email'
                                  name='email'
                                  placeholder='Enter Email'
                                  className={styles.add_form_input}
                                  value={val.email}
                                  onChange={(e)=> handleChange_multiForms(e,'coordination',index)}
                                   isInvalid={!!errors.coordination_info[index].email}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.coordination_info[index].email}
                    </Form.Control.Feedback>
                  </Form.Group>
                  </Col>
        
                  <Col lg={2} md={6} className={styles.coordinate_service_col}>
                  <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    Phone <span>*</span>
                    </Form.Label>
                    <Form.Control type='text'
                                  name='phone'
                                  maxLength={10}
                                  placeholder='Enter Phone'
                                  className={styles.add_form_input}
                                  value={val.phone}
                                  onChange={(e)=> handleChange_multiForms(e,'coordination',index)}
                                   isInvalid={!!errors.coordination_info[index].phone}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.coordination_info[index].phone}
                    </Form.Control.Feedback>
                  </Form.Group>
                  </Col>
        
                  <Col lg={2} md={6} className={styles.coordinate_service_col}>
                  <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                    DOB <span>*</span>
                    </Form.Label>
                    <Form.Control type='date'
                                  max="1999-12-31"
                                  name='dob'
                                  className={styles.add_form_input}
                                  value={val.dob}
                                  style={{ color: val.dob === "" ? "#CBCBCB" : "#000000" }} // Apply red color if placeholder is selected
                                  onChange={(e)=> handleChange_multiForms(e,'coordination',index)}
                                   isInvalid={!!errors.coordination_info[index].dob}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.coordination_info[index].dob}
                    </Form.Control.Feedback>
                  </Form.Group>
                  </Col>
        
                  <Col lg={4} md={6} className={styles.coordinate_service_col}>
                  <Form.Group className={styles.add_form_grp}>
                    <Form.Label className={styles.add_form_label}>
                   Designation <span>*</span>
                    </Form.Label>
                    <Form.Select name='designation'
                                 className={styles.add_form_input}
                                 value={val.designation}
                                 style={{ color: val.designation === "" ? "#CBCBCB" : "#000000" }} // Apply red color if placeholder is selected
                                  onChange={(e)=> handleChange_multiForms(e,'coordination',index)}
                                   isInvalid={!!errors.coordination_info[index].designation}>
                                <option value='' disabled>Select</option>
                                {
                                    desg_data.map((val,index)=>{
                                        return <option value={val.value} key={index}>{val.name}</option>
                                    })
                                }
                    </Form.Select>
                    <Form.Control.Feedback type='invalid'>
                        {errors.coordination_info[index].designation}
                    </Form.Control.Feedback>
                  </Form.Group>
                  </Col>
                </Row>
                    </Col>
        
                    <Col md={1} className='d-flex align-items-center'>
                    <button className={styles.cross_btn} onClick={()=>cancel_form_fun('coordination',index)}>
                        X
                    </button>
                    </Col>
                </Row>
            })
        }
       
       <div className={styles.add_multiform_btn_main_div}>
        <button className={`${styles.cross_btn} w-auto mb-4 mt-0`}
                onClick={()=>add_form_fun('coordination')}>
            + Add
        </button>
        </div>
        </>
        {/* End Coordination Point */}

        {/* Divider */}
        <div className={styles.add_divider}></div>

         {/* Service Information */}
         <>
        <p className={styles.add_form_subtitle}>
        Service Information
        </p>
        {
            formData.service_info.map((val_ser,ser_index)=>{
                return <Row key={ser_index}>
                <Col md={11}>
            <Row className='mb-3'>
              <Col lg={2} md={6} className={styles.coordinate_service_col}>
              <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Service <span>*</span>
                </Form.Label>
                <Form.Select name='service_name'
                             className={styles.add_form_input}
                             value={val_ser.service_name}
                             style={{ color: val_ser.service_name === "" ? "#CBCBCB" : "#000000" }}
                             onChange={(e)=> handleChange_multiForms(e,'serviceInfo',ser_index)}
                            isInvalid={!!errors.service_info[ser_index].service_name}
                              >
                            <option value='' disabled>Select</option>
                            {
                              service_arr.length !== 0 &&
                              service_arr.map((val,index)=>{
                                return <option value={val.id} key={index}>{val.service_name}</option>
                              })
                            }
                            
                </Form.Select>
                    <Form.Control.Feedback type='invalid'>
                        {errors.service_info[ser_index].service_name}
                    </Form.Control.Feedback>
              </Form.Group>
              </Col>
    
              <Col lg={2} md={6} className={styles.coordinate_service_col}>
              <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Pay Cycle <span>*</span>
                </Form.Label>
                <Form.Select name='pay_cycle'
                             className={styles.add_form_input}
                             value={val_ser.pay_cycle}
                             style={{ color: val_ser.pay_cycle === "" ? "#CBCBCB" : "#000000" }}
                             onChange={(e)=> handleChange_multiForms(e,'serviceInfo',ser_index)}
                            isInvalid={!!errors.service_info[ser_index].pay_cycle}
                              >
                            <option value='' disabled>Select</option>
                            {
                              pay_cycle_arr.length !== 0 &&
                              pay_cycle_arr.map((val,index)=>{
                                return <option value={val.value} key={index}>{val.name}</option>
                              })
                            }
                </Form.Select>
                <Form.Control.Feedback type='invalid'>
                        {errors.service_info[ser_index].pay_cycle}
                    </Form.Control.Feedback>
              </Form.Group>
              </Col>
    
              <Col lg={2} md={6} className={styles.coordinate_service_col}>
              <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Starting Date <span>*</span>
                </Form.Label>
                <Form.Control type='date'
                              name='starting_date'
                              className={styles.add_form_input}
                              value={val_ser.starting_date}
                              style={{ color: val_ser.starting_date === "" ? "#CBCBCB" : "#000000" }} // Apply red color if placeholder is selected
                              onChange={(e)=> handleChange_multiForms(e,'serviceInfo',ser_index)}
                             isInvalid={!!errors.service_info[ser_index].starting_date}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.service_info[ser_index].starting_date}
                    </Form.Control.Feedback>
              </Form.Group>
              </Col>

              <Col lg={2} md={6} className={styles.coordinate_service_col}>
              <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Timelines
                </Form.Label>
                <Form.Control type='text'
                              name='timelines'
                              placeholder='Enter Timelines'
                              className={styles.add_form_input}
                              value={val_ser.timelines}
                              onChange={(e)=> handleChange_multiForms(e,'serviceInfo',ser_index)}
                             isInvalid={!!errors.service_info[ser_index].timelines}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.service_info[ser_index].timelines}
                    </Form.Control.Feedback>
              </Form.Group>
              </Col>
    
              <Col lg={4} md={6} className={styles.coordinate_service_col}>
              <Form.Group className={styles.add_form_grp}>
                <Form.Label className={styles.add_form_label}>
                Cost <span>*</span>
                </Form.Label>
                <Form.Control type='text'
                              name='cost'
                              placeholder='Enter Cost'
                              className={styles.add_form_input}
                              value={val_ser.cost}
                              onChange={(e)=> handleChange_multiForms(e,'serviceInfo',ser_index)}
                             isInvalid={!!errors.service_info[ser_index].cost}/>
                    <Form.Control.Feedback type='invalid'>
                        {errors.service_info[ser_index].cost}
                    </Form.Control.Feedback>
              </Form.Group>
              </Col>
            </Row>
                </Col>
    
                <Col md={1} className='d-flex align-items-center'>
                <button className={styles.cross_btn} onClick={()=>cancel_form_fun('serviceInfo',ser_index)}>
                    X
                </button>
                </Col>
            </Row>
            })
        }
        
        <div className={styles.add_multiform_btn_main_div}>
        <button className={`${styles.cross_btn} w-auto mt-1 mb-5`}
                onClick={()=>add_form_fun('serviceInfo')}>
            + Add
        </button>
        </div>

        <p className={styles.add_service_total}>
        Total Business Worth : ₹{get_total_cost()}
        </p>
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
                         style={{ color: formData.state === "" ? "#CBCBCB" : "#000000" }}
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
                         style={{ color: formData.status === "" ? "#CBCBCB" : "#000000" }}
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

      {/* {console.log('errors:',errors)}
      {console.log('formData:',formData)} */}

      {/* Modal */}
      <CloseModal
       show={close_modal}
       onHide={()=>setClose_modal(false)}
       path="/view-clients"
       />
      {/* End of Modal */}
    </>
  )
}

export default AddClient
