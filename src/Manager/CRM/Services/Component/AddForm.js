import React, { lazy, useEffect, useState } from 'react'

//Css
import styles from '../../../../SuperAdmin/styles/CommonCSS/AddModal.module.css'
import { Form } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import useGetClients from '../../../../CustomHooks/useGetClients'
import useGetServices from '../../../../CustomHooks/useGetServices'
import { AddPayScale } from '../../../../CommonData/AddPayScale'

function AddForm({setAdd_check}) {
  //FormData
  const [formData,setFormData] = useState({
    client_id:'',
    service_name: '',
    sub_service_id: '',
    pay_cycle: "",
    starting_date: "",
    timelines: "",
    cost: ""
 })

 const [errors,setErrors] = useState({})

 

 // OnChange
 const [clear_check,setClear_check] = useState(true)
  const [sub_service_arr,setSub_service_arr] = useState([]) 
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
      if(res_data.status === '1')
      {
        setSub_service_arr(res_data.data)
      }
      else
      {
        setSub_service_arr([])
      }
    }
    catch(error)
    {
        console.error('Application errors:',error)
    }
  }
 const handleChange = (e) =>
 {
  setApi_msg('')
  setClear_check(false)
    const {name,value} = e.target
    const newData = {...formData}
    if(name === 'cost')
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
        else if(name === 'service_name')
        {
          getSubService(value)
          newData[name] = value;
          setFormData(newData) 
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
 const auth_token = useSelector((state)=>state.crm_authData.token)

  const [api_msg,setApi_msg] = useState('')
  const [api_msg_status,setApi_msg_status] = useState('')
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
        
      const res_body = {
        client_id:formData.client_id,
        service_name: formData.service_name,
        sub_service_id: formData.sub_service_id,
        pay_cycle: formData.pay_cycle,
        starting_date: formData.starting_date,
        timelines: formData.timelines,
        cost: formData.cost.replace('₹','')
      }
      //console.log('res_body:',res_body)
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/add`,{
        method: 'POST',
        headers: {
          'Content-Type' : 'application/json',
          'x-auth-token' : auth_token
        },
        body: JSON.stringify(res_body)
      })

      const res_data = await response.json()
      //console.log('res_data:',res_data)
      if(res_data.status === '1')
      {
        setFormData({
            client_id:'',
            service_name: '',
            sub_service_id: '',
            pay_cycle: "",
            starting_date: "",
            timelines: "",
            cost: ""
         })
         
         setApi_msg(res_data.message)
         setApi_msg_status(res_data.status)
         //Clear the message in 2second
         setTimeout(() => {
          setApi_msg('')
          setApi_msg_status(""); // Clear the message after 2 seconds
        }, 2000);
         setAdd_check(true)
      }
      else
      {
        setApi_msg('Something went wrong!!')
        setApi_msg_status(res_data.status)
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
        client_id,
        service_name,
        sub_service_id,
        pay_cycle,
        starting_date,
        timelines,
        cost
     } = {...formData}

     const newErrors = {}


     if(client_id === '') {newErrors.client_id = 'Please select the client name'}

     if(service_name === '') {newErrors.service_name = 'Please select the service name'}

     if(sub_service_id === '') {newErrors.sub_service_id = 'Please select the sub service'}

     if(pay_cycle === '') {newErrors.pay_cycle = 'Please select the pay cycle'}
     
     if(starting_date === '') {newErrors.starting_date = 'Please select the starting date'}

     if(timelines === '') {newErrors.timelines = 'Please enter timelines'}

     if(cost === '' || cost === '.' || 
        cost === '₹.' || cost === '₹')
    {newErrors.cost = 'Please enter the cost'}

     return newErrors

 }

 //Close
 const close_fun = () => 
 {
     setApi_msg('')
     setClear_check(true)
     setFormData({
        client_id:'',
        service_name: '',
        sub_service_id: '',
        pay_cycle: "",
        starting_date: "",
        timelines: "",
        cost: ""
     })

     setErrors({
        client_id:'',
        service_name: '',
        sub_service_id: '',
        pay_cycle: "",
        starting_date: "",
        timelines: "",
        cost: ""
     })
 }

//Clients
const client_arr = useGetClients()

//Service
 const service_arr_data = useGetServices()
        const [servcie_arr,setServcie_arr] = useState([])
        useEffect(()=>{
              if(service_arr_data.length !== 0)
              {
                const filter_data = service_arr_data.filter((val)=>val.is_parent === 1)
               // console.log('filter_data:',filter_data)
               setServcie_arr(filter_data)
              }
            },[service_arr_data])



//Pay Cycle
const pay_cycle_arr = AddPayScale
  return (
    <>
        {/* name */}
        <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Client Name <span>*</span>
            </Form.Label>
            <Form.Select name='client_id'
                         className={styles.add_form_input}
                         value={formData.client_id}
                         style={{ color: formData.client_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.client_id === "" ? "13px" : "16px",
                          fontWeight: formData.client_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.client_id}>
                        <option value='' disabled>Select</option>
                        {
                          client_arr.length !== 0 &&
                          client_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.company_name}</option>
                          })
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.client_id}
            </Form.Control.Feedback>
          </Form.Group>

           {/* service */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Service Name <span>*</span>
            </Form.Label>
            <Form.Select name='service_name'
                         className={styles.add_form_input}
                         value={formData.service_name}
                         style={{ color: formData.service_name === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.service_name === "" ? "13px" : "16px",
                          fontWeight: formData.service_name === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.service_name}>
                        <option value='' disabled>Select</option>
                        {
                          servcie_arr.length !== 0 &&
                          servcie_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.service_name}</option>
                          })
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.service_name}
            </Form.Control.Feedback>
          </Form.Group>
       
        {/* Sub Services */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Sub Services <span>*</span>
            </Form.Label>
            <Form.Select name='sub_service_id'
                         className={styles.add_form_input}
                         value={formData.sub_service_id}
                         style={{ color: formData.sub_service_id === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.sub_service_id === "" ? "13px" : "16px",
                          fontWeight: formData.sub_service_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.sub_service_id}>
                        <option value='' disabled>Select</option>
                        {
                          sub_service_arr.length !== 0 &&
                          sub_service_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.service_name}</option>
                          })
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.sub_service_id}
            </Form.Control.Feedback>
          </Form.Group>
         
         {/* Pay Cycle */}
         <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Pay Cycle <span>*</span>
            </Form.Label>
            <Form.Select name='pay_cycle'
                         className={styles.add_form_input}
                         value={formData.pay_cycle}
                         style={{ color: formData.pay_cycle === "" ? "#CBCBCB" : "#000000",
                          fontSize: formData.pay_cycle === "" ? "13px" : "16px",
                          fontWeight: formData.pay_cycle === "" ? "300px" : "400", }} 
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.pay_cycle}>
                        <option value='' disabled>Select</option>
                        {
                          pay_cycle_arr.length !== 0 &&
                          pay_cycle_arr.map((val,index)=>{
                            return <option value={val.value} key={index}>{val.name}</option>
                          })
                        }
                        
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
                {errors.pay_cycle}
            </Form.Control.Feedback>
          </Form.Group>


            {/* Starting Date */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Starting Date <span>*</span>
            </Form.Label>
            <Form.Control type='date'
                          name='starting_date'
                          className={styles.add_form_input}
                          value={formData.starting_date}
                          style={{ color: formData.starting_date === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.starting_date === "" ? "13px" : "16px",
                            fontWeight: formData.starting_date === "" ? "300px" : "400", }}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.starting_date}/>
            <Form.Control.Feedback type='invalid'>
                {errors.starting_date}
            </Form.Control.Feedback>
          </Form.Group>


          {/* Timelines */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Timelines <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='timelines'
                          placeholder='Enter Timelines'
                          className={styles.add_form_input}
                          value={formData.timelines}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.timelines}/>
            <Form.Control.Feedback type='invalid'>
                {errors.timelines}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Cost */}
       <Form.Group className={styles.add_form_grp}>
            <Form.Label className={styles.add_form_label}>
            Cost <span>*</span>
            </Form.Label>
            <Form.Control type='text'
                          name='cost'
                          placeholder='Enter Cost'
                          className={styles.add_form_input}
                          value={formData.cost}
                          onChange={(e)=> handleChange(e)}
                          isInvalid={!!errors.cost}/>
            <Form.Control.Feedback type='invalid'>
                {errors.cost}
            </Form.Control.Feedback>
          </Form.Group>
        
        {
          api_msg !== '' &&
          <p className='error_form_msg' style={{color: api_msg_status === '1' ? 'green' : '#dc3545'}}>
            {api_msg}
          </p>
        }
          <div className={styles.add_btn_main_div}>
        <button className={`${styles.save_btn} tbl_add_btn`} onClick={(e)=>handleSubmit(e)}>
           + Add
        </button>

        <button className={styles.close_btn} 
                onClick={()=>close_fun()}
                disabled={clear_check}
                style={{
                        pointerEvents: clear_check ? 'none' : 'auto'
                        }}>
           Clear
        </button>
        </div>

    </>
  )
}

export default AddForm
